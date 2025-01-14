import { Request, Response, NextFunction } from "express";
import { BadRequestError, ConflictError } from "../../../exceptions";
import { ProtectedRequest } from "src/types";
import PrescriptionService from "./prescription.service";

class PrescriptionController {
  service: PrescriptionService;

  constructor() {
    this.service = new PrescriptionService();
  }

  getAll = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<Response> => {
    try {
      const { limit, skip, status } = req.query;
      const limitValue = limit ? Number(limit) : 20;
      const offsetValue = skip ? Number(skip) : 0;
      const filter: { [key: string]: any } = {
        status,
      };

      const prescriptions = await this.service.getAllPrescriptions(
        offsetValue,
        limitValue,
        filter
      );
      return res.status(200).json({ status: "success", data: prescriptions });
    } catch (err: any) {
      next(err);
    }
  };

  createPrescription = async (
    req: ProtectedRequest,
    res: Response,
    next: NextFunction
  ): Promise<Response> => {
    try {
      const { clientName, location, picture } = req.body;

      const userId = req.user?.id;
      if (!userId) throw new BadRequestError("No user id provided");

      const prescription = await this.service.addPrescription({ ...req.body });

      return res.status(201).json({ status: "success", data: prescription });
    } catch (err: any) {
      next(err);
    }
  };

  updatePrescription = async (
    req: ProtectedRequest,
    res: Response,
    next: NextFunction
  ): Promise<Response> => {
    try {
      const id = req.user?.id; // req.user?.id ||
      if (!id) throw new BadRequestError("No id provided");

      const prescriptionId = req.params.id;
      if (!prescriptionId)
        throw new BadRequestError("No prescription id provided");

      const { picture, status } = req.body;

      const product = await this.service.updatePrescription(prescriptionId, {
        ...req.body,
      });

      return res.status(200).json({ status: "success", data: product });
    } catch (err: any) {
      next(err);
    }
  };
}

export default PrescriptionController;
