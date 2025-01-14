import { Request } from "express";
import { IProvider, IUser, Role } from "./interfaces";

export type TokenData = { id: string; roles: Role[] };

export interface ProtectedRequest extends Request {
  user: IUser;
}

export type PublicUserData = Omit<IUser, "password" | "refreshTokens">;
export type PublicProviderData = Omit<IProvider, "password" | "refreshTokens">;
