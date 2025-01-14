// import { IOrder } from "../interfaces";
// import { prisma } from "../database";

// class OrderService {
//   public async getAllOrders(skip: number, limit: number, filter?: any): Promise<IOrder[]> {
//     return await prisma.order.findMany({
//       skip,
//       take: limit,
//       include: {
//         orderItem: true,
//       },
//       where: filter
//     });
//   }

//   public async getOrder(id: string): Promise<IOrder> {
//     return await prisma.order.findUnique({
//       where: { id },
//       include: {
//         orderItem: true,
//       },
//     });
//   }

//   public async createOrder(data: IOrder): Promise<IOrder> {
//     const { orderItem, ...orderData } = data;
//     return await prisma.order.create({
//       data: {
//         ...orderData,
//         orderItem: {
//           create: orderItem,
//         },
//       },
//       include: {
//         orderItem: true,
//       },
//     });
//   }
// }

// export default OrderService;
