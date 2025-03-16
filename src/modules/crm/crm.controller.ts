import { Request, Response, NextFunction } from "express";
import CRMService from "./crm.service";


class CRMController {
  private service: CRMService;

  constructor() {
    this.service = new CRMService();
  }

  public createCustomer = async (req: Request, res: Response, next: NextFunction): Promise<Response> => {
    try {
      const { name, subject, time, emailBody } = req.body;
      const newCustomer = await this.service.createCustomer({ name, subject, time, emailBody });
      return res.status(201).json({ status: "success", data: newCustomer });
    } catch (err: any) {
      next(err);
    }
  };

  public getAllCustomers = async (req: Request, res: Response, next: NextFunction): Promise<Response> => {
    try {
      const customers = await this.service.getAllCustomers();
      return res.status(200).json({ status: "success", data: customers });
    } catch (err: any) {
      next(err);
    }
  };

  public updateCustomer = async (req: Request, res: Response, next: NextFunction): Promise<Response> => {
    try {
      const { id } = req.params;
      const { name, subject, time, emailBody } = req.body;
      const updatedCustomer = await this.service.updateCustomer(id, { name, subject, time, emailBody });
      return res.status(200).json({ status: "success", data: updatedCustomer });
    } catch (err: any) {
      next(err);
    }
  };

  public deleteCustomer = async (req: Request, res: Response, next: NextFunction): Promise<Response> => {
    try {
      const { id } = req.params;
      await this.service.deleteCustomer(id);
      return res.status(204).send();
    } catch (err: any) {
      next(err);
    }
  };
}

export default CRMController;