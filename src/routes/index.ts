import adminRouter from "./admin.routes";
import authRouter from "./auth.routes";
import providerRouter from "./provider.routes";
import userRouter from "./user.routes";
import healthRouter from "./health.routes";
import staffRouter from "./staff.routes";
import patientRouter from "./patient.routes";
import { appointmentRouter } from "../modules/patient/routes";
import billingRouter from "./billing.routes";
import partnerRouter from "./partner.routes";
// import orderRouter from "./order.routes";
// import reportRouter from "./report.routes";
// import settingsRouter from "./settings.router";

export {
  adminRouter,
  authRouter,
  providerRouter,
  userRouter,
  healthRouter,
  staffRouter,
  patientRouter,
  appointmentRouter,
  billingRouter,
  partnerRouter,
  // orderRouter,
  // reportRouter,
};
