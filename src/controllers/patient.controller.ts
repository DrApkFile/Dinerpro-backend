import { Response, NextFunction } from "express";
import { ProtectedRequest } from "../types";
import { PatientService, ProviderService } from "../services";
import { BadRequestError, ConflictError } from "../exceptions";

class PatientController {
  service: PatientService;
  private provider: ProviderService;

  constructor() {
    this.service = new PatientService();
    this.provider = new ProviderService();
  }

  getAll = async (
    req: ProtectedRequest,
    res: Response,
    next: NextFunction
  ): Promise<Response> => {
    try {
      const { skip, limit } = req.query;

      const offsetValue = skip ? Number(skip) : 0;
      const limitValue = limit ? Number(limit) : 20;

      const patients = await this.service.getAllPatients(
        offsetValue,
        limitValue
      );
      return res.status(200).json({ status: "success", data: patients });
    } catch (error: any) {
      next(error);
    }
  };

  getMyPatients = async (
    req: ProtectedRequest,
    res: Response,
    next: NextFunction
  ): Promise<Response> => {
    try {
      const provider = await this.provider.getProvider({
        user_id: req.user.id,
      });
      if (!provider) throw new BadRequestError(`Invalid request!`);

      const { skip, limit } = req.query;

      const offsetValue = skip ? Number(skip) : 0;
      const limitValue = limit ? Number(limit) : 20;

      const patients = await this.service.getPatients(offsetValue, limitValue, {
        provider_id: provider.id,
      });

      return res.status(200).json({ status: "success", data: patients });
    } catch (error: any) {
      next(error);
    }
  };

  getPatientById = async (
    req: ProtectedRequest,
    res: Response,
    next: NextFunction
  ): Promise<Response> => {
    try {
      const id = req.params.id;
      if (!id) throw new BadRequestError(`Invalid request!`);

      const patient = await this.service.getPatientById(id);

      return res.status(200).json({ status: "success", data: patient });
    } catch (error: any) {
      next(error);
    }
  };

  createPatient = async (
    req: ProtectedRequest,
    res: Response,
    next: NextFunction
  ): Promise<Response> => {
    try {
      const provider = await this.provider.getProvider({
        user_id: req.user.id,
      });

      if (!provider)
        return res
          .status(400)
          .json({ status: "failed", message: "Invalid request!" });

      const existingPatient = await this.service.getPatient({
        patient_fullname: `${req.user.first_name} ${req.user.last_name}`,
      });
      if (existingPatient)
        return res
          .status(409)
          .json({ status: "failed", message: "Patient already exists!" });

      const patient = await this.service.createPatient({
        provider_id: provider.id,
        ...req.body,
      });

      return res.status(201).json({
        status: "success",
        message: "Patient created successfully!",
        data: patient,
      });
    } catch (error: any) {
      console.error("Error creating patient:", error);

      return res.status(500).json({
        status: "failed",
        message: error.message || "An unexpected error occurred",
      });
    }
  };

  updatePatient = async (
    req: ProtectedRequest,
    res: Response,
    next: NextFunction
  ): Promise<Response> => {
    try {
      const provider = await this.provider.getProvider({
        user_id: req.user.id,
      });
      if (!provider) throw new BadRequestError(`Invalid request!`);

      const patient_id = req.params.id;
      if (!patient_id) throw new BadRequestError(`No patient id provided!`);

      const patient = await this.service.updatePatient(
        provider.id,
        patient_id,
        { ...req.body }
      );
      return res.status(200).json({ status: "success", data: patient });
    } catch (error: any) {
      next(error);
    }
  };

  // deletePatient = async (
  //   req: ProtectedRequest,
  //   res: Response,
  //   next: NextFunction
  // ): Promise<Response> => {
  //   try {
  //     const provider = await this.provider.getProvider({
  //       user_id: req.user.id,
  //     });
  //     if (!provider) throw new BadRequestError(`Invalid id!`);

  //     const patient_id = req.params.id;
  //     if (!patient_id) throw new BadRequestError(`No patient id provided!`);

  //     const patient = await this.service.deletePatient(provider.id, patient_id);
  //     if (!patient) throw new BadRequestError(`Patient not found`);

  //     return res.status(200).json({ status: "success", data: patient });
  //   } catch (error: any) {
  //     next(error);
  //   }
  // };
}

export default PatientController;
