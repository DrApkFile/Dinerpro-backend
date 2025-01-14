import * as argon from "argon2";
import crypto from "crypto";

import {
  ACCESS_TOKEN_EXPIRY,
  ACCESS_TOKEN_SECRET,
  CLIENT_URL,
  REFRESH_TOKEN_EXPIRY,
  REFRESH_TOKEN_SECRET,
} from "../config";
import { sendEmail, signJWT, verifyJWT } from "../utils";
import {
  ConflictError,
  ForbiddenError,
  NotFoundError,
  UnauthorizedError,
} from "../exceptions";

import UserService from "./user.service";
import { IUser } from "../interfaces";
import { TokenData } from "../types";
import { assignRole } from "../middleware";
import { ProviderType } from "@prisma/client";
import ProviderService from "./provider.service";

class AuthService {
  user: UserService;
  provider: ProviderService;

  constructor() {
    this.user = new UserService();
    this.provider = new ProviderService();
  }

  public signTokens(resource: IUser): {
    accessToken: string;
    refreshToken: string;
  } {
    const data: TokenData = { id: resource.id, roles: resource.roles };

    const accessToken = signJWT(data, ACCESS_TOKEN_SECRET, ACCESS_TOKEN_EXPIRY);
    const refreshToken = signJWT(
      data,
      REFRESH_TOKEN_SECRET,
      REFRESH_TOKEN_EXPIRY
    );

    return { accessToken, refreshToken };
  }

  async refreshToken(refreshToken: string): Promise<{ accessToken: string }> {
    if (!refreshToken) throw new UnauthorizedError(`No token provided`);

    const token: TokenData = verifyJWT(refreshToken, REFRESH_TOKEN_SECRET);

    let resource: IUser;
    if (token.id) {
      resource = await this.user.getUser({ id: token.id });
    }

    if (!resource) throw new NotFoundError(`No user found`);

    const data: TokenData = { id: resource.id, roles: resource.roles };

    const accessToken = signJWT(data, ACCESS_TOKEN_SECRET, ACCESS_TOKEN_EXPIRY);
    return { accessToken };
  }

  public async login(
    email: string,
    password: string
  ): Promise<{ data: object; accessToken: string; refreshToken: string }> {
    const user = await this.user.getUser({ email });

    if (!user || !(await argon.verify(user.password, password))) {
      throw new UnauthorizedError(`Incorrect email or password!`);
    }

    const { refreshToken, accessToken } = this.signTokens(user);

    user.refreshTokens = user.refreshTokens || [];
    user.refreshTokens.push(refreshToken);

    await this.user.updateUser(user.id, {
      refreshTokens: user.refreshTokens,
    });

    return {
      data: { ...user, password: undefined, refreshTokens: undefined },
      accessToken,
      refreshToken,
    };
  }

  public async signup(
    first_name: string,
    last_name: string,
    email: string,
    password: string,
    address: string,
    phone_number: string,
    date_of_birth: Date,
    gender: string
  ): Promise<IUser> {
    const existingUser = await this.user.getUser({ email });
    if (existingUser)
      throw new ForbiddenError(`User with email ${email} already exists`);

    const hashedPassword = await argon.hash(password);

    const user = await this.user.createUser({
      first_name,
      last_name,
      email,
      password: hashedPassword,
      address,
      phone_number,
      date_of_birth,
      gender,
    });

    assignRole(user.id, "user");
    return user;
  }

  public async registerProvider(
    first_name: string,
    last_name: string,
    email: string,
    password: string,
    address: string,
    phone_number: string,
    date_of_birth: Date,
    gender: string,
    provider_name: string,
    provider_type: ProviderType,
    provider_address: string,
    medical_license_id: string
  ): Promise<IUser> {
    const existingUser = await this.user.getUser({ email });
    if (existingUser)
      throw new ConflictError(`User exists with the provided email!`);

    const id = await this.provider.getProvider({
      OR: [{ provider_name }, { medical_license_id }],
    });
    if (id)
      throw new ConflictError(
        `Provider exists with the provided name or medical ID!`
      );

    const hashedPassword = await argon.hash(password);

    const user = await this.user.createUser({
      first_name,
      last_name,
      email,
      password: hashedPassword,
      address,
      phone_number,
      date_of_birth,
      gender,
    });

    assignRole(user.id, "user");

    const updatedUser = await this.user.getUser({ id: user.id });

    await this.provider.createProvider({
      provider_name,
      provider_type,
      provider_address,
      medical_license_id,
      user_id: updatedUser.id,
    });

    await assignRole(user.id, "provider");

    return user;

    // const { accessToken, refreshToken } = this.signTokens(updatedUser);

    // updatedUser.refreshTokens = updatedUser.refreshTokens || [];
    // updatedUser.refreshTokens.push(refreshToken);

    // await this.user.updateUser(updatedUser.id, {
    //   refreshTokens: updatedUser.refreshTokens,
    // });

    // return { accessToken, refreshToken };
  }

  public async forgotPassword(email: string): Promise<void> {
    const user = await this.user.getUser({ email });
    if (!user) throw new NotFoundError(`User not found!`);

    const resetToken = crypto.randomBytes(32).toString("hex");
    const hashedToken = crypto
      .createHash("sha256")
      .update(resetToken)
      .digest("hex");
    const resetTokenExpires = new Date(Date.now() + 900);

    await this.user.updateUser(user.id, {
      resetToken: hashedToken,
      resetTokenExpires,
    });

    const resetURL = `${CLIENT_URL}/auth/reset-password/${resetToken}`;
    const placeholders = {
      "{{ user_name }}": `${user.first_name} ${user.last_name}`,
      "{{ reset_url }}": resetURL,
    };
    await sendEmail(
      email,
      "resetPassword",
      "Password Reset Request",
      placeholders
    );
  }

  public async resetPassword(
    resetToken: string,
    password: string
  ): Promise<void> {
    const hashedToken = crypto
      .createHash("sha256")
      .update(resetToken)
      .digest("hex");

    const user = await this.user.getUser({
      resetToken: hashedToken,
      resetTokenExpires: { gte: new Date() },
    });
    if (!user) throw new NotFoundError(`Invalid or expired reset token!`);

    const hashedPassword = await argon.hash(password);
    await this.user.updateUser(user.id, {
      password: hashedPassword,
      resetToken: null,
      resetTokenExpires: null,
    });
  }
}

export default AuthService;
