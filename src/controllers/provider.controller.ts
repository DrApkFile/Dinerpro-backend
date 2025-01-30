import { NextFunction, Response } from "express";
import { BadRequestError, ConflictError, NotFoundError } from "../exceptions";
import { ProviderService, UserService } from "../services";
import { ProtectedRequest } from "../types";
import * as argon from "argon2";
import { assignRole } from "../middleware";

class ProviderController {
  service: ProviderService;
  user: UserService;

  constructor() {
    this.service = new ProviderService();
    this.user = new UserService();
  }

  getAll = async (
    req: ProtectedRequest,
    res: Response,
    next: NextFunction
  ): Promise<Response> => {
    try {
      const { limit, skip } = req.query;
      const offsetValue = skip ? Number(skip) : 0;
      const limitValue = limit ? Number(limit) : 20;

      const providers = await this.service.getAllProviders(
        offsetValue,
        limitValue
      );

      return res.status(200).json({ status: "success", data: providers });
    } catch (err: any) {
      next(err);
    }
  };

  getProviderById = async (
    req: ProtectedRequest,
    res: Response,
    next: NextFunction
  ): Promise<Response> => {
    try {
      const id = req.params.id;
      if (!id) throw new BadRequestError(`No id provided`);

      const provider = await this.service.getProviderById(id);
      if (!provider) throw new NotFoundError(`No provider found!`);

      return res.status(200).json({ status: "success", data: provider });
    } catch (err: any) {
      next(err);
    }
  };

  createProvider = async (
    req: ProtectedRequest,
    res: Response,
    next: NextFunction
  ): Promise<Response> => {
    try {
      const {
        first_name,
        last_name,
        email,
        address,
        phone_number,
        date_of_birth,
        gender,
        provider_name,
        provider_type,
        provider_address,
        medical_license_id,
      } = req.body;
      const existingUser = await this.user.getUser({ email });
      if (existingUser)
        throw new ConflictError(`User exists with the provided email!`);

      const existingProvider = await this.service.getProvider({
        OR: [{ provider_name }, { medical_license_id }],
      });
      if (existingProvider)
        throw new ConflictError(
          "Provider exists with the provided name or medical ID!"
        );

      const hashedPassword = await argon.hash(req.body.password);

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

      const provider = await this.service.createProvider({
        provider_name,
        provider_type,
        provider_address,
        medical_license_id,
        user_id: user.id,
      });

      assignRole(user.id, "provider");

      return res.status(201).json({ status: "success", data: provider });
    } catch (err: any) {
      next(err);
    }
  };

  updateProvider = async (
    req: ProtectedRequest,
    res: Response,
    next: NextFunction
  ): Promise<Response> => {
    try {
      const providerId = req.params.id;

      // Validate providerId
      if (!providerId) throw new BadRequestError("No provider ID provided");

      // Get the provider from the database
      const provider = await this.service.getProvider({ id: providerId });
      if (!provider) throw new BadRequestError("Provider not found");

      // Update the provider with the new data
      const updatedProvider = await this.service.updateProvider(providerId, {
        ...req.body,
        updatedAt: new Date(),
      });

      return res.status(200).json({ status: "success", data: updatedProvider });
    } catch (err: any) {
      next(err); // Pass the error to the global error handler
    }
  };
}

export default ProviderController;
