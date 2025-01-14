import express from "express";
import { validateJwt, validateReqBody } from "../../../middleware";
import ProcurementController from "./procurement.controller";
import {
  createProcurementSchema,
  updateProcurementSchema,
} from "../../../validations";

const procurementController = new ProcurementController();

const router = express.Router();

router.use(validateJwt());
router.get("/me", procurementController.getMyProcurements);
router.get("/:id", procurementController.getProcurementByID);

router.post(
  "/",
  validateReqBody(createProcurementSchema),
  procurementController.createProcurement
);
router.post("/view", procurementController.createProcurementByInventoryID);
router.patch(
  "/:id",
  validateReqBody(updateProcurementSchema),
  procurementController.updateProcurement
);

export default router;
