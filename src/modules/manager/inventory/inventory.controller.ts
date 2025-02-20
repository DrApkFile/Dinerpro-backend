import { Response, NextFunction } from "express";
import {
  BadRequestError,
  ConflictError,
  NotFoundError,
} from "../../../exceptions";
import InventoryService from "./inventory.service";
import { generateInventoryID } from "../../../utils";
import { ProtectedRequest } from "../../../types";
import { ProviderService } from "../../../services";

class InventoryController {
  service: InventoryService;
  private provider: ProviderService;

  constructor() {
    this.service = new InventoryService();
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

      const products = await this.service.getAllProducts(
        offsetValue,
        limitValue
      );
      return res.status(200).json({ status: "success", data: products });
    } catch (err: any) {
      next(err);
    }
  };

  getProduct = async (
    req: ProtectedRequest,
    res: Response,
    next: NextFunction
  ): Promise<Response> => {
    try {
      const id = req.params.id;
      const product = await this.service.getProductById(id);
      return res.status(200).json({ status: "success", data: product });
    } catch (err: any) {
      next(err);
    }
  };

  getProductByInventoryID = async (
    req: ProtectedRequest,
    res: Response,
    next: NextFunction
  ): Promise<Response> => {
    try {
      const inventory_id = req.params.inventory_id;
      if (!inventory_id) throw new BadRequestError("No id provided");

      const product = await this.service.getProductByInventoryId(inventory_id);
      if (!product) throw new NotFoundError("Product not found");

      return res.status(200).json({ status: "success", data: product });
    } catch (err: any) {
      next(err);
    }
  };

  getMyProducts = async (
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

      const products = await this.service.where({
        provider_id: provider.id,
      });

      return res.status(200).json({ status: "success", data: products });
    } catch (err: any) {
      next(err);
    }
  };

  createProduct = async (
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

      const { itemName, brand } = req.body;

      const productExists = await this.service.whereOne({
        provider_id: provider.id,
        itemName,
        brand,
      });

      if (productExists)
        throw new ConflictError(
          `The product with the name: ${itemName} and brand: ${brand} already exists in your inventory!`
        );

      const newInventoryId = generateInventoryID(itemName);

      const product = await this.service.createProduct({
        provider_id: provider.id,
        inventory_id: newInventoryId,
        ...req.body,
      });

      return res.status(201).json({ status: "success", data: product });
    } catch (err: any) {
      next(err);
    }
  };

  updateProduct = async (
    req: ProtectedRequest,
    res: Response,
    next: NextFunction
  ): Promise<Response> => {
    try {
      const user = req.user.id;
      const provider = await this.provider.getProvider({ user_id: user });
      if (!provider) throw new NotFoundError(`Provider not found!`);

      const product_id = req.params.id;
      if (!product_id) throw new BadRequestError("No id provided");

      const existingProduct = await this.service.getProductById(product_id);
      if (!existingProduct) throw new NotFoundError("Product not found!");

      console.log("Updating product with data:", req.body);

      const { updatedAt, ...updateData } = req.body;

      const product = await this.service.updateProduct(
        provider.id,
        product_id,
        updateData
      );

      return res.status(200).json({ status: "success", data: product });
    } catch (err: any) {
      next(err);
    }
  };

  deleteProduct = async (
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

      const product_id = req.params.id;
      if (!product_id) throw new BadRequestError("No id provided");

      await this.service.deleteProduct(provider.id, product_id);
      return res.status(200).json({ status: "success" });
    } catch (err: any) {
      next(err);
    }
  };

  deleteManyProducts = async (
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

      const { filter } = req.body;
      if (!filter) throw new BadRequestError("No filter provided");

      await this.service.deleteManyProducts({
        provider_id: provider.id,
        ...filter,
      });

      return res.status(200).json({ status: "success" });
    } catch (err: any) {
      next(err);
    }
  };
}

export default InventoryController;
