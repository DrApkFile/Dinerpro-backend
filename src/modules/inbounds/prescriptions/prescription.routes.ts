import express from "express";
import { validateJwt, validateReqBody } from "../../../middleware";
import { createPrescriptionSchema } from "../../../validations";
import PrescriptionController from "./prescription.controller";

const prescriptionController = new PrescriptionController();

const router = express.Router();

router.use(validateJwt());

router.get("/", prescriptionController.getAll);
router.post("/", validateReqBody(createPrescriptionSchema), prescriptionController.createPrescription);
router.put("/:id", prescriptionController.updatePrescription);

export default router;
