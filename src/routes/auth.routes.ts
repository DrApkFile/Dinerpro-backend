import express from "express";
import { validateReqBody } from "../middleware";
import {
  createProviderSchema,
  loginSchema,
  registerSchema,
} from "../validations";
import { AuthController } from "../controllers";

const authController = new AuthController();

const authRouter = express.Router();

authRouter.post(
  "/signup",
  validateReqBody(registerSchema),
  authController.signup
);
authRouter.post("/login", validateReqBody(loginSchema), authController.login);
authRouter.post(
  "/signup/provider",
  validateReqBody(createProviderSchema),
  authController.registerProvider
);

authRouter.post("/refreshToken", authController.refreshTokens);
authRouter.post("/forgot-password", authController.forgotPassword);
authRouter.patch("/reset-password/:token", authController.resetPassword);

export default authRouter;
