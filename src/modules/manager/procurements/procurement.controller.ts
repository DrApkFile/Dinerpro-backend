import { Request, Response, NextFunction } from "express";
import InventoryService from "../inventory/inventory.service";
import ProcurementService from "./procurement.service";
import { IProcurements } from "../../../interfaces";
import { NotFoundError, BadRequestError } from "../../../exceptions";

const inventoryService = new InventoryService();
const procurementService = new ProcurementService();

class ProcurementController {
  public async getAll(req: Request, res: Response, next: NextFunction): Promise<Response> {
    try {
      const procurements = await procurementService.getAllProcurements();
      return res.status(200).json({ status: "success", data: procurements });
    } catch (err: any) {
      next(err);
    }
  }

  public async getMyProcurements(req: Request, res: Response, next: NextFunction): Promise<Response> {
    try {
      const { provider_id } = req.query;
      const procurements = await procurementService.getProcurementsByProviderId(provider_id as string);
      return res.status(200).json({ status: "success", data: procurements });
    } catch (err: any) {
      next(err);
    }
  }

  public async getProcurementByID(req: Request, res: Response, next: NextFunction): Promise<Response> {
    try {
      const { id } = req.params;
      const procurement = await procurementService.getProcurementById(id);
      if (!procurement) throw new NotFoundError("Procurement not found");
      return res.status(200).json({ status: "success", data: procurement });
    } catch (err: any) {
      next(err);
    }
  }

  public async createProcurement(req: Request, res: Response, next: NextFunction): Promise<Response> {
    try {
      const { inventory_id, itemName, brand, quantityNumber, quantityUnit, provider_id } = req.body;

      const inventoryItem = await inventoryService.whereOne({ id: inventory_id });
      if (!inventoryItem) throw new NotFoundError("Inventory item not found");

      const newProcurement = await procurementService.createProcurement({
        inventory_id,
        itemName,
        brand,
        quantityNumber,
        quantityUnit,
        provider_id,
      });

      return res.status(201).json({ status: "success", data: newProcurement });
    } catch (err: any) {
      next(err);
    }
  }

  public async createProcurementByInventoryID(req: Request, res: Response, next: NextFunction): Promise<Response> {
    try {
      const { inventory_id } = req.params;
      const { itemName, brand, quantityNumber, quantityUnit, provider_id } = req.body;

      const inventoryItem = await inventoryService.whereOne({ id: inventory_id });
      if (!inventoryItem) throw new NotFoundError("Inventory item not found");

      const newProcurement = await procurementService.createProcurement({
        inventory_id,
        itemName,
        brand,
        quantityNumber,
        quantityUnit,
        provider_id,
      });

      return res.status(201).json({ status: "success", data: newProcurement });
    } catch (err: any) {
      next(err);
    }
  }

  public async updateProcurement(req: Request, res: Response, next: NextFunction): Promise<Response> {
    try {
      const { id } = req.params;
      const { inventory_id, itemName, brand, quantityNumber, quantityUnit, provider_id } = req.body;

      const inventoryItem = await inventoryService.whereOne({ id: inventory_id });
      if (!inventoryItem) throw new NotFoundError("Inventory item not found");

      const updatedProcurement = await procurementService.updateProcurement(id, {
        inventory_id,
        itemName,
        brand,
        quantityNumber,
        quantityUnit,
        provider_id,
      });

      return res.status(200).json({ status: "success", data: updatedProcurement });
    } catch (err: any) {
      next(err);
    }
  }

  public async deleteProcurement(req: Request, res: Response, next: NextFunction): Promise<Response> {
    try {
      const { id } = req.params;

      await procurementService.deleteProcurement(id);

      return res.status(204).send();
    } catch (err: any) {
      next(err);
    }
  }
}

export default ProcurementController;