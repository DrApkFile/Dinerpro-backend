import { Request, Response, NextFunction } from "express";
import { BadRequestError, NotFoundError } from "../../../exceptions";
import InventoryService from "./inventory.service";
import { ProtectedRequest } from "../../../types";

class InventoryController {
  private service: InventoryService;

  constructor() {
    this.service = new InventoryService();
  }

  getAll = async (req: ProtectedRequest, res: Response, next: NextFunction): Promise<Response> => {
    try {
      const items = await this.service.getAllItems();
      return res.status(200).json({ status: "success", data: items });
    } catch (err: any) {
      next(err);
    }
  };

  getItem = async (req: Request, res: Response, next: NextFunction): Promise<Response> => {
    try {
      const { id } = req.params;
      if (!id) throw new BadRequestError("No id provided");

      const item = await this.service.getItemById(id);
      if (!item) throw new NotFoundError("Item not found");

      return res.status(200).json({ status: "success", data: item });
    } catch (err: any) {
      next(err);
    }
  };

  createItem = async (req: ProtectedRequest, res: Response, next: NextFunction): Promise<Response> => {
    try {
      const { itemName, quantity } = req.body;
      const { inventory_id, category, brand, dosageStrengthNumber, dosageStrengthUnit, dosageForm, expirationDate, location } = req.body;
      const { price, alert, provider_id } = req.body;
      const newItem = await this.service.createItem({ inventory_id, itemName, quantity, category, brand, dosageStrengthNumber, dosageStrengthUnit, price, alert, provider_id });
      return res.status(201).json({ status: "success", data: newItem });
    } catch (err: any) {
      next(err);
    }
  };

  updateItem = async (req: ProtectedRequest, res: Response, next: NextFunction): Promise<Response> => {
    try {
      const { id } = req.params;
      const { itemName, quantity } = req.body;
      const updatedItem = await this.service.updateItem(id, { itemName, quantity });
      return res.status(200).json({ status: "success", data: updatedItem });
    } catch (err: any) {
      next(err);
    }
  };

  deleteItem = async (req: ProtectedRequest, res: Response, next: NextFunction): Promise<Response> => {
    try {
      const { id } = req.params;
      await this.service.deleteItem(id);
      return res.status(204).send();
    } catch (err: any) {
      next(err);
    }
  };
}

export default InventoryController;