import { Response, NextFunction } from "express";
import { ProtectedRequest } from "../../../types";
import { BadRequestError } from "../../../exceptions";
import MedicalHistoryService from "../services/medicalHistory.service";

class MedicalHistoryController {
  service: MedicalHistoryService;

  constructor() {
    this.service = new MedicalHistoryService();
  }

  getMedicalHistory = async (
    req: ProtectedRequest,
    res: Response,
    next: NextFunction
  ): Promise<Response> => {
    try {
      if (!req.params.patient_id) throw new BadRequestError(`Invalid request!`);

      const { skip, limit } = req.query;

      const offsetValue = skip ? Number(skip) : 0;
      const limitValue = limit ? Number(limit) : 20;

      const medicalHistory = await this.service.getAllMedicalHistory(
        req.params.patient_id,
        offsetValue,
        limitValue
      );

      return res.status(200).json({ status: "success", data: medicalHistory });
    } catch (error: any) {
      next(error);
    }
  };

  createMedicalHistory = async (
    req: ProtectedRequest,
    res: Response,
    next: NextFunction
  ): Promise<Response> => {
    try {
      if (!req.params.patient_id) throw new BadRequestError(`Invalid request!`);

      const medicalHistory = await this.service.createMedicalHistory({
        ...req.body,
        patient_id: req.params.patient_id,
      });

      return res.status(201).json({ status: "success", data: medicalHistory });
    } catch (error: any) {
      if (error.code === "P2003") {
        return res.status(400).json({
          status: "error",
          message: `Invalid patient_id: ${req.params.patient_id}. Patient does not exist.`,
        });
      }
      next(error);
    }
  };

  updateMedicalHistory = async (
    req: ProtectedRequest,
    res: Response,
    next: NextFunction
  ): Promise<Response> => {
    try {
      if (!req.params.patient_id && !req.params.medical_history_id)
        throw new BadRequestError(`Invalid request!`);

      const medicalHistory = await this.service.updateMedicalHistory(
        req.params.patient_id,
        req.params.medical_history_id,
        { ...req.body, updatedAt: new Date() }
      );

      return res.status(200).json({ status: "success", data: medicalHistory });
    } catch (error: any) {
      next(error);
    }
  };
}

export default MedicalHistoryController;
