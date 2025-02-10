import { Router } from "express";
import PrescriptionMainController from "../controllers/prescriptionMain.controller";
import { checkRole, validateJwt, validateReqBody } from "../middleware";
import {
  prescriptionMainSchema,
  updatePrescriptionMainSchema,
} from "../validations/patientSchema";

const prescriptionMainRouter = Router();
const prescriptionMainController = new PrescriptionMainController();

prescriptionMainRouter.use(validateJwt(), checkRole(["provider", "admin"]));

prescriptionMainRouter.get(
  "/me",
  prescriptionMainController.getPrescriptionsByProvider
);

prescriptionMainRouter.post(
  "/create",
  validateReqBody(prescriptionMainSchema),
  prescriptionMainController.createPrescription
);

prescriptionMainRouter.get(
  "/:id",
  prescriptionMainController.getPrescriptionById
);
prescriptionMainRouter.put(
  "/:id/update",
  validateReqBody(updatePrescriptionMainSchema),
  prescriptionMainController.updatePrescription
);
prescriptionMainRouter.delete(
  "/:id",
  prescriptionMainController.deletePrescription
);

export default prescriptionMainRouter;
