// import { IReport } from "../interfaces";
// import { prisma } from "../database";

// class ReportService {
//   public async getAllReports(skip: number, limit: number): Promise<IReport[]> {
//     return await prisma.report.findMany({
//       skip,
//       take: limit,
//     });
//   }

//   public async getReport(filter: object): Promise<IReport | null> {
//     return await prisma.report.findFirst({
//       where: filter,
//     });
//   }

//   public async getReportById(id: string): Promise<IReport | null> {
//     return await prisma.report.findUnique({
//       where: { id },
//     });
//   }

//   public async createReport(data: IReport): Promise<IReport> {
//     if (data.reportType == "defect") {
//       data = {
//         procurementId: data.procurementId,
//         itemName: data.itemName,
//         title: data.title,
//         quantity: data.quantity,
//         reportType: data.reportType,
//       };
//     } else {
//       data = {
//         procurementId: data.procurementId,
//         supplierName: data.supplierName,
//         supplierAddress: data.supplierAddress,
//         supplierEmail: data.supplierEmail,
//         supplierPhone: data.supplierPhone,
//         repName: data.repName,
//         reportType: data.reportType,
//       };
//     }
//     return await prisma.report.create({ data });
//   }

//   public async updateReport(
//     id: string,
//     data: IReport
//   ): Promise<IReport | null> {
//     if (data.reportType == "defect") {
//       data = {
//         procurementId: data.procurementId,
//         itemName: data.itemName,
//         title: data.title,
//         quantity: data.quantity,
//         reportType: data.reportType,
//       };
//     } else {
//       data = {
//         procurementId: data.procurementId,
//         supplierName: data.supplierName,
//         supplierAddress: data.supplierAddress,
//         supplierEmail: data.supplierEmail,
//         supplierPhone: data.supplierPhone,
//         repName: data.repName,
//         reportType: data.reportType,
//       };
//       return await prisma.report.update({
//         where: { id },
//         data,
//       });
//     }
//   }
// }

// export default ReportService;
