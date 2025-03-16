import { Request, Response, NextFunction } from "express";
import { BadRequestError, NotFoundError } from "../../../exceptions";
import ClientService from "./client.service";
import { ProtectedRequest } from "../../../types";

class ClientController {
  private service: ClientService;

  constructor() {
    this.service = new ClientService();
  }

  getAll = async (req: ProtectedRequest, res: Response, next: NextFunction): Promise<Response> => {
    try {
      const clients = await this.service.getAllClients();
      return res.status(200).json({ status: "success", data: clients });
    } catch (err: any) {
      next(err);
    }
  };

  getClient = async (req: Request, res: Response, next: NextFunction): Promise<Response> => {
    try {
      const { id } = req.params;
      if (!id) throw new BadRequestError("No id provided");

      const client = await this.service.getClientById(id);
      if (!client) throw new NotFoundError("Client not found");

      return res.status(200).json({ status: "success", data: client });
    } catch (err: any) {
      next(err);
    }
  };

  createClient = async (req: ProtectedRequest, res: Response, next: NextFunction): Promise<Response> => {
    try {
      const { clientId, name, loyaltyLevel, purchaseCount, lifetimeValue, status } = req.body;
      const newClient = await this.service.createClient({ clientId, name, loyaltyLevel, purchaseCount, lifetimeValue, status });
      return res.status(201).json({ status: "success", data: newClient });
    } catch (err: any) {
      next(err);
    }
  };

  updateClient = async (req: ProtectedRequest, res: Response, next: NextFunction): Promise<Response> => {
    try {
      const { id } = req.params;
      const { clientId, name, loyaltyLevel, purchaseCount, lifetimeValue, status } = req.body;
      const updatedClient = await this.service.updateClient(id, { clientId, name, loyaltyLevel, purchaseCount, lifetimeValue, status });
      return res.status(200).json({ status: "success", data: updatedClient });
    } catch (err: any) {
      next(err);
    }
  };

  deleteClient = async (req: ProtectedRequest, res: Response, next: NextFunction): Promise<Response> => {
    try {
      const { id } = req.params;
      await this.service.deleteClient(id);
      return res.status(204).send();
    } catch (err: any) {
      next(err);
    }
  };
}

export default ClientController;