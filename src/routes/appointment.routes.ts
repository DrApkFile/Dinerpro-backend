import express from "express";
import { AppointmentController } from "../controllers";
import { validateReqBody, validateJwt, checkRole } from "../middleware";
import {
  createAppointmentSchema,
  updateAppointmentSchema,
} from "../validations";

const appointmentController = new AppointmentController();

const appointmentRouter = express.Router();

appointmentRouter.use(validateJwt(), checkRole(["provider", "admin"]));

appointmentRouter.post(
  "/",
  validateReqBody(createAppointmentSchema),
  appointmentController.createAppointment
);
appointmentRouter.get("/", appointmentController.getAllAppointments);
appointmentRouter.get(
  "/provider",
  appointmentController.getAppointmentsByProviderId
);
appointmentRouter.get("/:id", appointmentController.getAppointmentById);
appointmentRouter.patch(
  "/:id",
  validateReqBody(updateAppointmentSchema),
  appointmentController.updateAppointment
);
appointmentRouter.delete("/:id", appointmentController.deleteAppointment);

export default appointmentRouter;
