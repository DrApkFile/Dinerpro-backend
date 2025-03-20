import { ProtectedRequest } from "../types";
import { AuthService } from "../services";
import { Request, Response, NextFunction } from "express";

class AuthController {
  service: AuthService;

  constructor() {
    this.service = new AuthService();
  }

  signup = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<Response> => {
    try {
      const {
        first_name,
        last_name,
        email,
        password,
        role,
        // address,
        // phone_number,
        // date_of_birth,
        // gender,
      } = req.body;

      const user = await this.service.signup(
        first_name,
        last_name,
        email,
        password,
        role
        // address,
        // phone_number,
        // date_of_birth,
        // gender
      );

      return res.status(201).json({
        status: "success",
        message: "User successfully registered.",
        data: user,
      });
    } catch (err: any) {
      next(err);
    }
  };

  login = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<Response> => {
    try {
      const { email, password } = req.body;

      const data = await this.service.login(email, password);

      return res
        .cookie("jwt", data.refreshToken, {
          httpOnly: true,
          secure: true,
          sameSite: "none",
          // maxAge:
        })
        .status(200)
        .json({
          status: "success",
          message: "Login successful. Access token generated.",
          data,
        });
    } catch (err: any) {
      next(err);
    }
  };

  registerProvider = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<Response> => {
    try {
      const {
        first_name,
        last_name,
        email,
        password,
        address,
        phone_number,
        date_of_birth,
        gender,
        provider_name,
        provider_type,
        provider_address,
        medical_license_id,
      } = req.body;

      const data = await this.service.registerProvider(
        first_name,
        last_name,
        email,
        password,
        address,
        phone_number,
        date_of_birth,
        gender,
        provider_name,
        provider_type,
        provider_address,
        medical_license_id
      );

      return res.status(201).json({
        status: "success",
        message: "Provider successfully registered.",
        data,
      });
    } catch (err: any) {
      next(err);
    }
  };

  refreshTokens = async (
    req: ProtectedRequest,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const refreshToken = req.cookies.jwt;
      const accessToken = await this.service.refreshToken(refreshToken);
      res.status(200).json({
        status: "success",
        message: "Access token refreshed successfully.",
        accessToken,
      });
    } catch (err: any) {
      next(err);
    }
  };

  forgotPassword = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const { email } = req.body;
      await this.service.forgotPassword(email);
      res.status(200).json({
        status: "success",
        message: "Password reset link has been sent to your email.",
      });
    } catch (err: any) {
      next(err);
    }
  };

  resetPassword = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const { token } = req.params;
      const { password } = req.body;
      await this.service.resetPassword(token, password);
      res.status(200).json({
        status: "success",
        message: "Your password has been successfully reset.",
      });
    } catch (err: any) {
      next(err);
    }
  };
}

export default AuthController;
