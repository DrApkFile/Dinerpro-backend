import express from "express";
import { validateReqBody, validateJwt, checkRole } from "../middleware";
import {
  ProviderController,
  StaffController,
  UserController,
} from "../controllers";

import {
  addStaffSchema,
  inviteStaffSchema,
  updateProviderSchema,
} from "../validations";

const providerController = new ProviderController();
const staffController = new StaffController();
const userController = new UserController();

const providerRouter = express.Router();
providerRouter.use(validateJwt(), checkRole(["provider", "admin"]));

// Provider specific routes
providerRouter.get("/me", userController.getMe);
providerRouter.get("/:id", providerController.getProviderById);
providerRouter.patch(
  "/:id",
  validateReqBody(updateProviderSchema),
  providerController.updateProvider
);

// Staff routes
providerRouter.get("/:id/staff", staffController.getMyStaffs);
providerRouter.get("/:id/staff/:staff_id", staffController.getStaffById);
providerRouter.post(
  "/:id/staff",
  validateReqBody(addStaffSchema),
  staffController.addStaff
);
providerRouter.post(
  "/:id/staff/invite",
  validateReqBody(inviteStaffSchema),
  staffController.inviteStaff
);
providerRouter.delete("/:id/staff/:staff_id", staffController.deleteStaff);

export default providerRouter;
