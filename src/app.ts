import express, { Application, Request, Response } from "express";
import morgan from "morgan";
import cors from "cors";
import helmet from "helmet";
import compression from "compression";
import cookieParser from "cookie-parser";

import {
  adminRouter,
  authRouter,
  providerRouter,
  userRouter,
  healthRouter,
  staffRouter,
  patientRouter,
  billingRouter,
  partnerRouter,
  appointmentRouter,
  prescriptionMainRouter,
  paymentRouter,
} from "./routes";

import { inventoryRoutes, procurementRoutes } from "./modules/manager";
import { prescriptionRoutes, dispensaryCounterRoutes } from "./modules/inbounds";
import clientRouter from "./modules/manager/client/client.routes";
import crmRouter from "./routes/crm.routes"; // Import the CRM routes

import { errHandler } from "./exceptions";

export default async (app: Application) => {
  if (process.env.ENV === "development") app.use(morgan("dev"));

  app.use(cors());

  app.use(helmet());

  app.use(express.json());
  app.use(express.urlencoded({ extended: false }));

  app.use(cookieParser());
  app.use(compression());

  app.use("/", healthRouter);
  app.use("/admin", adminRouter);
  app.use("/auth", authRouter);
  app.use("/user", userRouter);
  app.use("/provider", providerRouter);
  app.use("/staff", staffRouter);
  app.use("/patient", patientRouter);

  app.use("/manager/inventory", inventoryRoutes);
  app.use("/manager/procurements", procurementRoutes);
  app.use("/manager/clients", clientRouter);
  app.use('/manager/dispensary', dispensaryCounterRoutes)
  app.use("/inbounds/prescriptions", prescriptionRoutes);
  app.use("/billing", billingRouter);
  app.use("/partner", partnerRouter);

  app.use("/appointment", appointmentRouter);

  app.use("/prescriptionMain", prescriptionMainRouter);

  app.all("*", function (req: Request, res: Response): Response {
    return res.status(404).json({
      status: "failed",
      message: "The requested route was not found on this server.",
    });
  });

  app.use(errHandler);
};