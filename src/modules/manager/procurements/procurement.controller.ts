import { Response, NextFunction } from "express";
import { BadRequestError, NotFoundError } from "../../../exceptions";
import { ProtectedRequest } from "../../../types";
import ProcurementService from "./procurement.service";
import InventoryService from "../inventory/inventory.service";
import { ProviderService } from "../../../services";
import { generateInventoryID } from "../../../utils";
import { Prisma } from "@prisma/client";
import { sendProcurementNoticeEmail } from "../../../utils/email";

class ProcurementController {
  service: ProcurementService;
  private inventory: InventoryService;
  private provider: ProviderService;

  constructor() {
    this.service = new ProcurementService();
    this.inventory = new InventoryService();
    this.provider = new ProviderService();
  }

  getAll = async (
    req: ProtectedRequest,
    res: Response,
    next: NextFunction
  ): Promise<Response> => {
    try {
      const { limit, skip } = req.query;
      const offsetValue = skip ? Number(skip) : 0;
      const limitValue = limit ? Number(limit) : 20;

      const procurement = await this.service.getAllProcurements(
        offsetValue,
        limitValue
      );
      return res.status(200).json({ status: "success", data: procurement });
    } catch (err: any) {
      next(err);
    }
  };

  getProcurementByID = async (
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

      const id = req.params.id;
      if (!id) throw new BadRequestError("No id provided");

      const item = await this.service.getProcurementById(provider.id, id);
      return res.status(200).json({ status: "success", data: item });
    } catch (err: any) {
      next(err);
    }
  };

  getMyProcurements = async (
    req: ProtectedRequest,
    res: Response,
    next: NextFunction
  ): Promise<Response> => {
    try {
      const provider = await this.provider.getProvider({
        user_id: req.user.id,
      });
      if (!provider) throw new BadRequestError(`Invalid id!`);

      const { limit, skip } = req.query;
      const offsetValue = skip ? Number(skip) : 0;
      const limitValue = limit ? Number(limit) : 20;

      const items = await this.service.getProcurements(
        offsetValue,
        limitValue,
        { provider_id: provider.id }
      );
      return res.status(200).json({ status: "success", data: items });
    } catch (err: any) {
      next(err);
    }
  };

  createProcurementByInventoryID = async (
    req: ProtectedRequest,
    res: Response,
    next: NextFunction
  ): Promise<Response> => {
    try {
      const provider = await this.provider.getProvider({
        user_id: req.user.id,
      });
      if (!provider) throw new BadRequestError(`Invalid id!`);

      const { inventory_id, sendMail } = req.body;
      if (!inventory_id) throw new BadRequestError("No inventory id provided");

      const inventory = await this.inventory.whereOne({
        provider_id: provider.id,
        inventory_id: inventory_id,
      });
      if (!inventory) {
        throw new NotFoundError("Inventory not found with provided ID");
      }

      if (sendMail) {
        await sendProcurementNoticeEmail(
          sendMail,
          inventory.brand,
          inventory.inventory_id
        );
      }
      const procurement = await this.service.createProcurement({
        provider_id: provider.id,
        itemName: inventory.itemName,
        brand: inventory.brand,
        ...req.body,
      });
      return res.status(201).json({ status: "success", data: procurement });
    } catch (err: any) {
      next(err);
    }
  };

  createProcurement = async (
    req: ProtectedRequest,
    res: Response,
    next: NextFunction
  ): Promise<Response> => {
    try {
      const user = req.user.id;
      const provider = await this.provider.getProvider({
        user_id: user,
      });
      if (!provider)
        return res
          .status(404)
          .json({ status: "failed", message: "Provider not found!" });

      const {
        itemName,
        brand,
        quantity,
        category,
        dosageStrengthNumber,
        dosageStrengthUnit,
        alert,
        price,
        alertQuantity,
        quantityUnit,
        quantityNumber,
        sendMail,
      } = req.body;

      const productExists = await this.inventory.whereOne({
        provider_id: provider.id,
        itemName,
        brand,
      });

      if (productExists)
        return res.status(409).json({
          status: "failed",
          message: `The product with the name '${itemName}' and brand '${brand}' already exists in your inventory!`,
        });

      const newInventoryId = generateInventoryID(itemName);

      if (sendMail) {
        await sendProcurementNoticeEmail(sendMail, brand, newInventoryId);
      }

      const product = await this.inventory.createProduct({
        provider_id: provider.id,
        inventory_id: newInventoryId,
        quantity,
        category,
        dosageStrengthNumber,
        dosageStrengthUnit,
        alert,
        price,
        alertQuantity,
        brand,
        itemName,
      });

      const procurement = await this.service.createProcurement({
        provider_id: provider.id,
        itemName: product.itemName,
        brand: product.brand,
        inventory_id: product.inventory_id,
        quantityNumber,
        quantityUnit,
      });

      return res.status(201).json({ status: "success", data: procurement });
    } catch (err: any) {
      console.error("Error creating procurement:", err);

      if (err instanceof Prisma.PrismaClientValidationError) {
        return res.status(400).json({
          status: "failed",
          message: "Invalid data format. Please check your request payload.",
          details: err.message,
        });
      }

      return res.status(500).json({
        status: "failed",
        message: "An unexpected error occurred. Please try again later.",
      });
    }
  };

  updateProcurement = async (
    req: ProtectedRequest,
    res: Response,
    next: NextFunction
  ): Promise<Response> => {
    try {
      const provider = await this.provider.getProvider({
        user_id: req.user.id,
      });
      if (!provider) throw new BadRequestError(`Invalid id!`);

      const id = req.params.id;
      if (!id) throw new BadRequestError("No id provided!");

      const findProcurement = await this.service.getProcurementById(
        provider.id,
        id
      );

      const procurement = await this.service.updateProcurement(
        provider.id,
        findProcurement.id,
        { ...req.body, updatedAt: new Date() }
      );

      return res.status(200).json({ status: "success", data: procurement });
    } catch (err: any) {
      next(err);
    }
  };
}

export default ProcurementController;
