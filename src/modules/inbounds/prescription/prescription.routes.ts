import express from "express";
import { checkRole, validateJwt, validateReqBody } from "../../../middleware";
import { createPrescriptionSchema, updatePrescriptionSchema } from "../../../validations/prescription.validation";
import PrescriptionController from "./prescription.controller";

const prescriptionController = new PrescriptionController();

const prescriptionRouter = express.Router();
prescriptionRouter.use(validateJwt(), checkRole(["provider"]));

prescriptionRouter.get("/", prescriptionController.getAll);
prescriptionRouter.get("/:id", prescriptionController.getPrescription);
prescriptionRouter.post("/", validateReqBody(createPrescriptionSchema), prescriptionController.createPrescription);
prescriptionRouter.patch("/:id", validateReqBody(updatePrescriptionSchema), prescriptionController.updatePrescription);
prescriptionRouter.delete("/:id", prescriptionController.deletePrescription);

export default prescriptionRouter;