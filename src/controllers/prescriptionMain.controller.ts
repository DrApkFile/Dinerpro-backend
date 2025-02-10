import { Request, Response, NextFunction } from "express";
import { BadRequestError, NotFoundError } from "../exceptions";
import {
  PatientService,
  PrescriptionMainService,
  ProviderService,
} from "../services";
import { ProtectedRequest } from "../types";

class PrescriptionMainController {
  private service: PrescriptionMainService;
  private provider: ProviderService;
  private patient: PatientService;

  constructor() {
    this.service = new PrescriptionMainService();
    this.provider = new ProviderService();
    this.patient = new PatientService();
  }

  public createPrescription = async (
    req: ProtectedRequest,
    res: Response,
    next: NextFunction
  ): Promise<Response> => {
    try {
      const user = req.user.id;

      const provider = await this.provider.getProvider({
        user_id: user,
      });

      if (!provider) throw new NotFoundError(`Provider not found!`);

      const {
        patientId,
        chiefComplaints,
        onExamination,
        diagnosis,
        drugDetails,
        instructions,
        status,
      } = req.body;

      if (!patientId || !drugDetails || !status) {
        throw new BadRequestError("Missing required fields.");
      }

      const patient = await this.patient.getPatientById(patientId);
      if (!patient) {
        throw new BadRequestError("Patient not found.");
      }

      const prescription = await this.service.createPrescription({
        providerId: provider.id,
        patientId,
        chiefComplaints,
        onExamination,
        diagnosis,
        drugDetails,
        instructions,
        status,
      });

      return res.status(201).json({
        status: "success",
        message: "Prescription created successfully.",
        data: prescription,
      });
    } catch (err: any) {
      next(err);
    }
  };

  public getPrescriptionById = async (
    req: ProtectedRequest,
    res: Response,
    next: NextFunction
  ): Promise<Response> => {
    try {
      const { id } = req.params;

      const prescription = await this.service.getPrescriptionById(id);
      if (!prescription) throw new NotFoundError("Prescription not found.");

      return res.status(200).json({
        status: "success",
        message: "Prescription retrieved successfully.",
        data: prescription,
      });
    } catch (err: any) {
      next(err);
    }
  };

  public getPrescriptionsByProvider = async (
    req: ProtectedRequest,
    res: Response,
    next: NextFunction
  ): Promise<Response> => {
    try {
      const user = req.user.id;

      const provider = await this.provider.getProvider({
        user_id: user,
      });

      if (!provider) throw new NotFoundError(`Provider not found!`);

      const prescriptions = await this.service.getPrescriptionsByProvider(
        provider.id
      );

      return res.status(200).json({
        status: "success",
        message: "Prescriptions retrieved successfully.",
        data: prescriptions,
      });
    } catch (err: any) {
      next(err);
    }
  };

  public updatePrescription = async (
    req: ProtectedRequest,
    res: Response,
    next: NextFunction
  ): Promise<Response> => {
    try {
      const { id } = req.params;
      const updatedData = req.body;

      const updatedPrescription = await this.service.updatePrescription(
        id,
        updatedData
      );

      return res.status(200).json({
        status: "success",
        message: "Prescription updated successfully.",
        data: updatedPrescription,
      });
    } catch (err: any) {
      next(err);
    }
  };

  public deletePrescription = async (
    req: ProtectedRequest,
    res: Response,
    next: NextFunction
  ): Promise<Response> => {
    try {
      const { id } = req.params;

      await this.service.deletePrescription(id);

      return res.status(200).json({
        status: "success",
        message: "Prescription deleted successfully.",
      });
    } catch (err: any) {
      next(err);
    }
  };
}

export default PrescriptionMainController;
