// import { Request, Response, NextFunction } from "express";
// import {
//   BadRequestError,
//   ConflictError,
//   NotFoundError,
// } from "../../../exceptions";
// import { ProtectedRequest } from "src/types";
// import DispensaryCounterService from "./dispensaryCounter.service";
// import InventoryService from "../../manager/inventory/inventory.service";

// class DispensaryCounterController {
//   service: DispensaryCounterService;
//   inventory: InventoryService;

//   constructor() {
//     this.service = new DispensaryCounterService();
//     this.inventory = new InventoryService();
//   }

//   getAll = async (
//     req: Request,
//     res: Response,
//     next: NextFunction
//   ): Promise<Response> => {
//     try {
//       const { limit, skip, available } = req.query;
//       const limitValue = limit ? Number(limit) : 20;
//       const offsetValue = skip ? Number(skip) : 0;

//       const filter: { [key: string]: any } = {};
//       if (available !== undefined) {
//         filter.available = available === "true";
//       }

//       const items = await this.service.getAllItems(
//         offsetValue,
//         limitValue,
//         filter
//       );
//       return res.status(200).json({ status: "success", data: items });
//     } catch (err: any) {
//       next(err);
//     }
//   };

//   getItemByID = async (
//     req: Request,
//     res: Response,
//     next: NextFunction
//   ): Promise<Response> => {
//     try {
//       const id = req.params.id;
//       if (!id) throw new BadRequestError("No id provided");

//       const item = await this.service.getItemFromCounterByID(id);
//       return res.status(200).json({ status: "success", data: item });
//     } catch (err: any) {
//       next(err);
//     }
//   };

//   getItemByInventoryID = async (
//     req: Request,
//     res: Response,
//     next: NextFunction
//   ): Promise<Response> => {
//     try {
//       const inventoryId = req.params.inventoryId;
//       if (!inventoryId) throw new BadRequestError("No inventory id provided");

//       const item = await this.service.getItemFromCounterByInventoryID(
//         inventoryId
//       );
//       return res.status(200).json({ status: "success", data: item });
//     } catch (err: any) {
//       next(err);
//     }
//   };

//   addItem = async (
//     req: ProtectedRequest,
//     res: Response,
//     next: NextFunction
//   ): Promise<Response> => {
//     try {
//       const pharmacyId = req.provider?.id;
//       if (!pharmacyId) throw new BadRequestError("No provider id provided");

//       const {
//         // inventoryId,
//         itemName,
//         category,
//         brand,
//         dosageStrengthNumber,
//         dosageStrengthUnit,
//         quantity,
//         price,
//         picture,
//         available,
//       } = req.body;

//       const item = await this.service.addProductToCounter({
//         pharmacyId,
//         ...req.body,
//       });
//       return res.status(201).json({ status: "success", data: item });
//     } catch (err: any) {
//       next(err);
//     }
//   };

//   addItemByInventoryID = async (
//     req: ProtectedRequest,
//     res: Response,
//     next: NextFunction
//   ): Promise<Response> => {
//     try {
//       const pharmacyId = req.provider?.id;
//       if (!pharmacyId) throw new BadRequestError("No provider id provided");

//       const { inventoryId, available } = req.body;

//       if (!inventoryId) throw new BadRequestError("No inventory ID provided");

//       const inventoryExists = await this.inventory.getProductByInventoryId(
//         inventoryId
//       );
//       if (!inventoryExists)
//         throw new NotFoundError(
//           `No product exists in inventory with id: ${inventoryId}`
//         );

//       const itemExists = await this.service.getItemFromCounterByInventoryID(
//         inventoryId
//       );
//       if (itemExists)
//         throw new ConflictError(
//           `Item with inventory id: ${inventoryId} already exists on the counter`
//         );

//       const itemData = {
//         inventoryId: req.body.inventoryId,
//         itemName: inventoryExists.itemName,
//         category: inventoryExists.category,
//         brand: inventoryExists.brand,
//         dosageStrengthNumber: inventoryExists.dosageStrengthNumber,
//         dosageStrengthUnit: inventoryExists.dosageStrengthUnit,
//         quantity: inventoryExists.quantity,
//         price: inventoryExists.price,
//         available: req.body.available,
//       };
//       const item = await this.service.addProductToCounter({
//         pharmacyId,
//         ...itemData,
//       });
//       return res.status(201).json({ status: "success", data: item });
//     } catch (err: any) {
//       next(err);
//     }
//   };

//   updateItemOnCounter = async (
//     req: ProtectedRequest,
//     res: Response,
//     next: NextFunction
//   ): Promise<Response> => {
//     try {
//       const pharmacyId = req.provider?.id;
//       if (!pharmacyId) throw new BadRequestError("No provider id provided");

//       const id = req.params.id;
//       if (!id) throw new BadRequestError("No counter id provided");

//       const {
//         dosageStrengthNumber,
//         dosageStrengthUnit,
//         quantity,
//         price,
//         picture,
//         available,
//       } = req.body;
//       const item = await this.service.updateProductOnCounter(id, {
//         ...req.body,
//       });

//       return res.status(200).json({ status: "success", data: item });
//     } catch (err: any) {
//       next(err);
//     }
//   };
// }

// export default DispensaryCounterController;
