import { Request, Response, NextFunction, RequestHandler } from "express";
import { BadRequestError, UnauthorizedError } from "../exceptions";
import { ProviderType } from "@prisma/client";
import { ProviderService } from "../services";
import { ProtectedRequest } from "../types";

const providerService = new ProviderService();

export default function (requiredType: ProviderType): RequestHandler {
  return async (req: ProtectedRequest, res: Response, next: NextFunction) => {
    try {
      const provider = await providerService.getProvider({
        user_id: req.user.id,
      });

      if (!provider) {
        throw new BadRequestError(
          "No provider found for your user ID. Please ensure your provider details are correct."
        );
      }

      if (provider.provider_type !== requiredType) {
        throw new UnauthorizedError(
          `Your provider type is "${provider.provider_type}", which doesn't match the required provider type of "${requiredType}". Please contact support if you think this is an error.`
        );
      }

      next();
    } catch (error) {
      if (error instanceof BadRequestError) {
        return res.status(400).json({
          status: "error",
          message: error.message,
          details:
            "Ensure your provider details are correct and associated with your user ID.",
        });
      }

      if (error instanceof UnauthorizedError) {
        return res.status(403).json({
          status: "error",
          message: error.message,
          details: `Your provider type does not match the required type. If you believe this is an issue, please contact support.`,
        });
      }

      next(error);
    }
  };
}
