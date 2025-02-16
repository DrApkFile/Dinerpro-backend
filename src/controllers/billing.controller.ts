import { NextFunction, Request, Response } from "express";
import { BadRequestError, UnauthorizedError } from "../exceptions";
import { ProtectedRequest } from "../types";
import { PatientService, ProviderService } from "../services";
import BillingService from "../services/billing.service";

class BillingController {
  service: BillingService;
  private patient: PatientService;
  private provider: ProviderService;

  constructor() {
    this.service = new BillingService();
    this.patient = new PatientService();
    this.provider = new ProviderService();
  }

  getAllInvoices = async (
    req: ProtectedRequest,
    res: Response,
    next: NextFunction
  ): Promise<Response> => {
    try {
      const { limit, skip } = req.query;
      const limitValue = limit ? Number(limit) : 20;
      const offsetValue = skip ? Number(skip) : 0;

      const invoices = await this.service.getAllInvoices(
        offsetValue,
        limitValue
      );
      return res.status(200).json({ status: "success", data: invoices });
    } catch (err: any) {
      next(err);
    }
  };

  getInvoiceById = async (
    req: ProtectedRequest,
    res: Response,
    next: NextFunction
  ): Promise<Response> => {
    try {
      const { invoice_id } = req.params;
      if (!invoice_id) throw new BadRequestError(`No invoice ID provided`);

      const invoice = await this.service.getInvoiceById(invoice_id);
      return res.status(200).json({ status: "success", data: invoice });
    } catch (err: any) {
      next(err);
    }
  };
  createInvoice = async (
    req: ProtectedRequest,
    res: Response,
    next: NextFunction
  ): Promise<Response> => {
    try {
      const provider = await this.provider.getProvider({
        user_id: req.user.id,
      });
      if (!provider) throw new BadRequestError("Invalid provider ID.");

      const { description, department, amount, due_date, patient_id } =
        req.body;

      if (!description || !department || !amount || !due_date || !patient_id) {
        throw new BadRequestError("Missing required invoice fields.");
      }

      const patient = await this.patient.getPatientById(patient_id);
      if (!patient) {
        throw new BadRequestError("Patient not found.");
      }

      const invoice = await this.service.createInvoice({
        description,
        department,
        amount,
        due_date: new Date(due_date),
        patient_id,
        provider_id: provider.id,
      });

      return res.status(201).json({ status: "success", data: invoice });
    } catch (err: any) {
      next(err);
    }
  };

  updateInvoice = async (
    req: ProtectedRequest,
    res: Response,
    next: NextFunction
  ): Promise<Response> => {
    try {
      const { invoice_id } = req.params;
      if (!invoice_id) throw new BadRequestError(`No invoice ID provided`);

      const updatedInvoice = await this.service.updateInvoice(
        invoice_id,
        req.body
      );
      return res.status(200).json({ status: "success", data: updatedInvoice });
    } catch (err: any) {
      next(err);
    }
  };

  deleteInvoice = async (
    req: ProtectedRequest,
    res: Response,
    next: NextFunction
  ): Promise<Response> => {
    try {
      const { invoice_id } = req.params;
      if (!invoice_id) throw new BadRequestError(`No invoice ID provided`);

      await this.service.deleteInvoice(invoice_id);
      return res
        .status(200)
        .json({ status: "success", message: "Invoice deleted successfully" });
    } catch (err: any) {
      next(err);
    }
  };
}

export default BillingController;
