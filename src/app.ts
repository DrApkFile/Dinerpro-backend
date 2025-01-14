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
  appointmentRouter,
  // orderRouter,
  // reportRouter,
} from "./routes";

import { inventoryRoutes, procurementRoutes } from "./modules/manager";
import {
  // dispensaryCounterRoutes,
  prescriptionRoutes,
} from "./modules/inbounds";

import { errHandler } from "./exceptions";

export default async (app: Application) => {
  // Log to console using morgan if app is in development
  if (process.env.ENV === "development") app.use(morgan("dev"));

  // CORS
  app.use(
    cors({
      origin: [
        "http://localhost:5173",
        "http://localhost:3000",
        "https://moonlit-ganache-9c94d4.netlify.app",
        "https://priscrption-pharmanager.vercel.app",
        "https://pharmanager-new-pi.vercel.app"
      ],
      credentials: true,
    })
  );
  app.use(helmet());

  // Request body parser
  app.use(express.json());
  app.use(express.urlencoded({ extended: false }));
  // Cookie parser
  app.use(cookieParser());
  app.use(compression());

  // Application Routes
  app.use("/", healthRouter); // Health check
  app.use("/admin", adminRouter);
  app.use("/auth", authRouter);
  app.use("/user", userRouter);
  app.use("/provider", providerRouter);
  app.use("/staff", staffRouter);
  app.use("/patient", patientRouter);
  app.use("/appointment", appointmentRouter);

  app.use("/manager/inventory", inventoryRoutes);
  app.use("/manager/procurements", procurementRoutes);

  // app.use("/inbounds/dispensaryCounter", dispensaryCounterRoutes);
  app.use("/inbounds/prescriptions", prescriptionRoutes);

  // app.use("/orders", orderRouter);
  // app.use("/reports", reportRouter);
  // app.use("/settings", settingsRouter);

  // Catch and handle all 404 errors
  app.all("*", function (req: Request, res: Response): Response {
    return res.sendStatus(404);
  });

  app.use(errHandler);
};
