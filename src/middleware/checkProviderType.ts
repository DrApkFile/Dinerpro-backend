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
        throw new BadRequestError("Invalid provider!");
      }

      if (provider.provider_type !== requiredType) {
        throw new UnauthorizedError(`Unauthorized!`);
      }

      next();
    } catch (error) {
      next(error);
    }
  };
}
