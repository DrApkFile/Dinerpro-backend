import express from "express";
import { validateJwt, checkRole, validateReqBody } from "../middleware";
import { StaffController } from "../controllers";

const staffController = new StaffController();

const staffRouter = express.Router();

staffRouter.use(validateJwt(), checkRole(["staff"]));

// staffRouter.get("/:id", staffController.getStaffById);
staffRouter.patch("/:id", staffController.updateStaff);

export default staffRouter;