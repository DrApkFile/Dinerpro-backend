import { NextFunction, Request, Response } from "express";
import { BadRequestError, NotFoundError } from "../exceptions";
import PaymentService from "../services/payment.service";
import { ProtectedRequest } from "../types";

class PaymentController {
  service: PaymentService;

  constructor() {
    this.service = new PaymentService();
  }

  getAllPayments = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<Response> => {
    try {
      const { limit, skip } = req.query;
      const limitValue = limit ? Number(limit) : 20;
      const offsetValue = skip ? Number(skip) : 0;

      const payments = await this.service.getAllPayments(offsetValue, limitValue);
      return res.status(200).json({ status: "success", data: payments });
    } catch (err: any) {
      next(err);
    }
  };

  getPaymentById = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<Response> => {
    try {
      const { payment_id } = req.params;
      if (!payment_id) throw new BadRequestError(`No payment ID provided`);

      const payment = await this.service.getPaymentById(payment_id);
      return res.status(200).json({ status: "success", data: payment });
    } catch (err: any) {
      next(err);
    }
  };

  createPayment = async (
    req: ProtectedRequest,
    res: Response,
    next: NextFunction
  ): Promise<Response> => {
    try {
      const { orderId, date, paymentId, amount, status, type } = req.body;

      if (!orderId || !date || !paymentId || !amount || !status || !type) {
        throw new BadRequestError("Missing required payment fields.");
      }

      const payment = await this.service.createPayment({
        orderId,
        date,
        paymentId,
        amount,
        status,
        type,
      });

      return res.status(201).json({ status: "success", data: payment });
    } catch (err: any) {
      next(err);
    }
  };

  updatePayment = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<Response> => {
    try {
      const { payment_id } = req.params;
      if (!payment_id) throw new BadRequestError(`No payment ID provided`);

      const updatedPayment = await this.service.updatePayment(payment_id, req.body);
      return res.status(200).json({ status: "success", data: updatedPayment });
    } catch (err: any) {
      next(err);
    }
  };

  deletePayment = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<Response> => {
    try {
      const { payment_id } = req.params;
      if (!payment_id) throw new BadRequestError(`No payment ID provided`);

      await this.service.deletePayment(payment_id);
      return res
        .status(200)
        .json({ status: "success", message: "Payment deleted successfully" });
    } catch (err: any) {
      next(err);
    }
  };

  initializePayment = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<Response> => {
    try {
      const { email, amount } = req.body;
      if (!email || !amount) {
        throw new BadRequestError("Missing required fields: email, amount.");
      }

      const paymentInitialization = await this.service.initializePayment({ email, amount });
      return res.status(200).json({ status: "success", data: paymentInitialization });
    } catch (err: any) {
      next(err);
    }
  };
}

export default PaymentController;
