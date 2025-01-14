// import express from "express";
// import { validateJwt, validateReqBody } from "../middleware";
// import { ReportController } from "../controllers";
// import {
//   createDefectReport,
//   createSupplierReport,
//   updateDefectReport,
//   updateSupplierReport,
// } from "../validations";

// const reportController = new ReportController();

// const reportRouter = express.Router();

// reportRouter.use(validateJwt());

// reportRouter.get("/", reportController.getAll);

// reportRouter.post(
//   "/defect/:id",
//   validateReqBody(createDefectReport),
//   reportController.createDefectReport
// );
// reportRouter.post(
//   "/supplier/:id",
//   validateReqBody(createSupplierReport),
//   reportController.createSupplierReport
// );

// reportRouter.patch(
//   "/defect/:id",
//   validateReqBody(updateDefectReport),
//   reportController.updateDefectReport
// );
// reportRouter.patch(
//   "/supplier/:id",
//   validateReqBody(updateSupplierReport),
//   reportController.updateSupplierReport
// );

// export default reportRouter;
