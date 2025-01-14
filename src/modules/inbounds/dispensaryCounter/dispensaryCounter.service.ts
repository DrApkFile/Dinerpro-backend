// import { IDispensaryCounter } from "src/interfaces";
// import { prisma } from "../../../database";

// class DispensaryCounterService {
//   public async getAllItems(
//     skip: number,
//     limit: number,
//     filter?: object
//   ): Promise<IDispensaryCounter[]> {
//     const items = await prisma.dispensaryCounter.findMany({
//       skip,
//       take: limit,
//       where: filter,
//     });
//     return items;
//   }

//   public async getItemFromCounterByID(id: string): Promise<IDispensaryCounter> {
//     return await prisma.dispensaryCounter.findUnique({
//       where: {
//         id,
//       },
//     });
//   }

//   public async getItemFromCounterByInventoryID(
//     inventoryId: string
//   ): Promise<IDispensaryCounter> {
//     return await prisma.dispensaryCounter.findFirst({
//       where: {
//         inventoryId: inventoryId,
//       },
//     });
//   }

//   public async addProductToCounter(
//     data: IDispensaryCounter
//   ): Promise<IDispensaryCounter> {
//     return await prisma.dispensaryCounter.create({
//       data,
//     });
//   }

//   public async updateProductOnCounter(
//     id: string,
//     data: object
//   ): Promise<IDispensaryCounter> {
//     return await prisma.dispensaryCounter.update({
//       where: {
//         id,
//       },
//       data: {
//         ...data
//       },
//     });
//   }
// }

// export default DispensaryCounterService;
