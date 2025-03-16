import express from "express";
import { UserController, StaffController } from "../controllers";
import { checkRole, validateJwt, validateReqBody } from "../middleware";

const userController = new UserController();
const staffController = new StaffController();

const userRouter = express.Router();
// userRouter.use(validateJwt(), checkRole(["user"]));
userRouter.use(validateJwt());

userRouter.get("/me", userController.getMe);
userRouter.get("/:id", userController.getUserById);
// userRouter.get("/email/:email", userController.getUser);
userRouter.patch("/:id/update-user", userController.updateUser);
userRouter.post(
  "/acceptInvite/:invite_id/:status",
  staffController.acceptInvite
);

export default userRouter;
