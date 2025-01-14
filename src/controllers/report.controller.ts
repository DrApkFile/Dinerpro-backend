// import { NextFunction, Request, Response } from "express";
// import { BadRequestError, NotFoundError } from "../exceptions";
// import { ReportService } from "../services";
// import { ProtectedRequest } from "src/types";
// import ProcurementService from "src/modules/manager/procurements/procurement.service";

// class ReportController {
//   service: ReportService;
//   procurement: ProcurementService;

//   constructor() {
//     this.service = new ReportService();
//   }

//   getAll = async (
//     req: ProtectedRequest,
//     res: Response,
//     next: NextFunction
//   ): Promise<Response | void> => {
//     try {
//       const pharmacy = req.pharmacy.id;
//       if (!pharmacy)
//         throw new BadRequestError("Please login as a pharmacy to proceed");

//       const { skip, limit } = req.query;
//       const offsetValue = skip ? Number(skip) : 0;
//       const limitValue = limit ? Number(limit) : 20;

//       const report = await this.service.getAllReports(offsetValue, limitValue);
//       return res.status(200).json({ status: "success", data: report });
//     } catch (err: any) {
//       next(err);
//     }
//   };

//   getReport;

//   createDefectReport = async (
//     req: ProtectedRequest,
//     res: Response,
//     next: NextFunction
//   ): Promise<Response | void> => {
//     try {
//       if (!req.pharmacy.id)
//         throw new BadRequestError("Please login as a pharmacy to proceed");

//       const procurementId = req.params.id;
//       if (!procurementId)
//         throw new BadRequestError("No procurement id provided");

//       // const procurementExists = await this.procurement.getProcurementById(
//       //   procurementId
//       // );
//       // if (!procurementExists)
//       //   throw new NotFoundError(`No procurement exists with provided id`);

//       const { itemName, title, quantity } = req.body;
//       const report = await this.service.createReport({
//         procurementId,
//         ...req.body,
//         reportType: "defect",
//       });

//       return res.status(200).json({ status: "success", data: report });
//     } catch (err: any) {
//       next(err);
//     }
//   };

//   createSupplierReport = async (
//     req: ProtectedRequest,
//     res: Response,
//     next: NextFunction
//   ): Promise<Response | void> => {
//     try {
//       if (!req.pharmacy.id)
//         throw new BadRequestError("Please login as a pharmacy to proceed");

//       const procurementId = req.params.id;
//       if (!procurementId)
//         throw new BadRequestError("No procurement id provided");

//       // const procurementExists = await this.procurement.getProcurementById(
//       //   procurementId
//       // );
//       // if (!procurementExists)
//       //   throw new NotFoundError(`No procurement exists with provided id`);

//       const {
//         supplierName,
//         supplierAddress,
//         supplierEmail,
//         supplierPhone,
//         repName,
//       } = req.body;
//       const report = await this.service.createReport({
//         procurementId,
//         ...req.body,
//         reportType: "supplier",
//       });

//       return res.status(200).json({ status: "success", data: report });
//     } catch (err: any) {
//       next(err);
//     }
//   };

//   updateDefectReport = async (
//     req: ProtectedRequest,
//     res: Response,
//     next: NextFunction
//   ): Promise<Response | void> => {
//     try {
//       if (!req.pharmacy.id)
//         throw new BadRequestError("Please login as a pharmacy to proceed");

//       const procurementId = req.params.id;
//       if (!procurementId)
//         throw new BadRequestError("No procurement id provided");

//       const { itemName, title, quantity } = req.body;
//       const report = await this.service.updateReport(procurementId, {
//         ...req.body,
//         reportType: "defect",
//       });
//       res.status(200).json({ status: "success", data: report });
//     } catch (err: any) {
//       next(err);
//     }
//   };

//   updateSupplierReport = async (
//     req: ProtectedRequest,
//     res: Response,
//     next: NextFunction
//   ): Promise<Response | void> => {
//     try {
//       if (!req.pharmacy.id)
//         throw new BadRequestError("Please login as a pharmacy to proceed");

//       const procurementId = req.params.id;
//       if (!procurementId)
//         throw new BadRequestError("No procurement id provided");

//       const {
//         supplierName,
//         supplierAddress,
//         supplierEmail,
//         supplierPhone,
//         repName,
//       } = req.body;
//       const report = await this.service.updateReport(procurementId, {
//         ...req.body,
//         reportType: "supplier",
//       });
//       res.status(200).json({ status: "success", data: report });
//     } catch (err: any) {
//       next(err);
//     }
//   };
// }

// export default ReportController;
