import { Request, Response, NextFunction } from "express";
import { BadRequestError, NotFoundError } from "../../../exceptions";
import { ProtectedRequest } from "../../../types";
import PrescriptionService from "./prescription.service";

class PrescriptionController {
  service: PrescriptionService;

  constructor() {
    this.service = new PrescriptionService();
  }

  getAll = async (req: Request, res: Response, next: NextFunction): Promise<Response> => {
    try {
      const { limit, skip, status } = req.query;
      const limitValue = limit ? Number(limit) : 20;
      const offsetValue = skip ? Number(skip) : 0;
      const filter: { [key: string]: any } = { status };

      const prescriptions = await this.service.getAllPrescriptions(offsetValue, limitValue, filter);
      return res.status(200).json({ status: "success", data: prescriptions });
    } catch (err: any) {
      next(err);
    }
  };

  getPrescription = async (req: Request, res: Response, next: NextFunction): Promise<Response> => {
    try {
      const { id } = req.params;
      if (!id) throw new BadRequestError("No id provided");

      const prescription = await this.service.getPrescriptionById(id);
      if (!prescription) throw new NotFoundError("Prescription not found");

      return res.status(200).json({ status: "success", data: prescription });
    } catch (err: any) {
      next(err);
    }
  };

  createPrescription = async (req: ProtectedRequest, res: Response, next: NextFunction): Promise<Response> => {
    try {
      const { date, uploadName, pharmacyName, dispensedStatus, quotedStatus, amount, accepted, Patient } = req.body;

      const { id } = req.body;
      if (!id) throw new BadRequestError("No id provided");

      const newPrescription = await this.service.createPrescription({
        id,
        date,
        uploadName,
        pharmacyName,
        dispensedStatus,
        quotedStatus,
        amount,
        accepted,
        Patient,
      });

      return res.status(201).json({ status: "success", data: newPrescription });
    } catch (err: any) {
      next(err);
    }
  };

  updatePrescription = async (req: ProtectedRequest, res: Response, next: NextFunction): Promise<Response> => {
    try {
      const { id } = req.params;
      const { date, uploadName, pharmacyName, dispensedStatus, quotedStatus, amount, accepted } = req.body;

      const updatedPrescription = await this.service.updatePrescription(id, {
        date,
        uploadName,
        pharmacyName,
        dispensedStatus,
        quotedStatus,
        amount,
        accepted,
      });

      return res.status(200).json({ status: "success", data: updatedPrescription });
    } catch (err: any) {
      next(err);
    }
  };

  deletePrescription = async (req: ProtectedRequest, res: Response, next: NextFunction): Promise<Response> => {
    try {
      const { id } = req.params;
      await this.service.deletePrescription(id);
      return res.status(204).send();
    } catch (err: any) {
      next(err);
    }
  };
}

export default PrescriptionController;