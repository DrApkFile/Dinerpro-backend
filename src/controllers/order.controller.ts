// import { OrderService } from "../services";
// import { NextFunction, Request, Response } from "express";
// import { BadRequestError, ConflictError, NotFoundError } from "../exceptions";
// import { IOrder } from "../interfaces";
// import { ProtectedRequest } from "src/types";
// import DispensaryCounterService from "src/modules/inbounds/dispensaryCounter/dispensaryCounter.service";

// class OrderController {
//   service: OrderService;
//   counter: DispensaryCounterService;

//   constructor() {
//     this.service = new OrderService();
//   }

//   getAll = async (
//     req: Request,
//     res: Response,
//     next: NextFunction
//   ): Promise<Response> => {
//     try {
//       const { limit, skip, orderStatus } = req.query;
//       const limitValue = limit ? Number(limit) : 20;
//       const offsetValue = skip ? Number(skip) : 0;
//       const filter = { orderStatus}

//       const orders = await this.service.getAllOrders(offsetValue, limitValue, filter);

//       return res.status(200).json({ status: "success", data: orders });
//     } catch (err: any) {
//       next(err);
//     }
//   };

//   getOrder = async (
//     req: Request,
//     res: Response,
//     next: NextFunction
//   ): Promise<Response> => {
//     try {
//       const orderId = req.params.id;
//       if (!orderId) throw new BadRequestError("No id provided");

//       const order = await this.service.getOrder(orderId);

//       return res.status(200).json({ status: "success", data: order });
//     } catch (err: any) {
//       next(err);
//     }
//   };

//   createOrder = async (
//     req: ProtectedRequest,
//     res: Response,
//     next: NextFunction
//   ): Promise<Response> => {
//     try {
//       const id = req.user?.id;
//       if (!id) throw new BadRequestError("No user id found");

//       const pharmacyId = req.pharmacy?.id;

//       const orderData: IOrder = req.body;
//       const order = await this.service.createOrder({ ...req.body, pharmacyId });

//       return res.status(201).json({ status: "success", data: order });
//     } catch (err: any) {
//       next(err);
//     }
//   };

//   async updateItemQuantityOnInventory(orderId: string) {
//     try {
//       const order = await this.service.getOrder(orderId);
//       if (!order) throw new NotFoundError("Order not found");

//       if (order.orderStatus == "completed")
//         throw new ConflictError("Order already completed");

//       for (const orderItem of order.orderItem) {
//         const { dispensaryCounterId, quantity } = orderItem;
//         const reduce = {
//           decrement: quantity,
//         };

//         await this.counter.updateProductOnCounter(dispensaryCounterId, {
//           ...orderItem,
//           reduce,
//         });
//       }
//     } catch (err: any) {
//       next: err;
//     }
//   }
// }

// export default OrderController;
