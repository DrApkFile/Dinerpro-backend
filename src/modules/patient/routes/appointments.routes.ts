import express from "express";
import {
  validateJwt,
  checkRole,
  validateReqBody,
  validateParams,
  checkProviderType,
} from "../../../middleware";
import { AppointmentController } from "../controllers";
import {
  createAppointmentSchema,
  fetchAppointmentSchema,
  updateAppointmentSchema,
} from "../../../validations";

const appointmentController = new AppointmentController();

const appointmentRouter = express.Router();

appointmentRouter.use(
  validateJwt(),
  checkRole(["provider"]),
  checkProviderType("hospital")
);

appointmentRouter.get(
  "/",
  // validateParams(fetchAllAppointmentsSchema),
  appointmentController.getAppointmentsForProvider
);
appointmentRouter.get(
  "/:appointment_id",
  validateParams(fetchAppointmentSchema),
  appointmentController.getAppointmentForProvider
);
appointmentRouter.post(
  "/:patient_id",
  validateReqBody(createAppointmentSchema),
  appointmentController.createAppointment
);
appointmentRouter.patch(
  "/:appointment_id",
  validateParams(fetchAppointmentSchema),
  validateReqBody(updateAppointmentSchema),
  appointmentController.updateAppointment
);

export default appointmentRouter;
