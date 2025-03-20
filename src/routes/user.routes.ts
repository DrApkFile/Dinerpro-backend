import express from "express";
import { UserController, StaffController } from "../controllers";
// import { checkRole, validateJwt, validateReqBody } from "../middleware";
import { authMiddleware } from "../middleware/auth.middleware";

const userController = new UserController();
const staffController = new StaffController();

const userRouter = express.Router();
// userRouter.use(validateJwt(), checkRole(["user"]));

userRouter.get("/me", authMiddleware, userController.getMe);
userRouter.get("/:id", authMiddleware, userController.getUserById);
// userRouter.get("/email/:email", userController.getUser);
userRouter.patch("/:id/update-user", authMiddleware, userController.updateUser);
userRouter.post(
  "/acceptInvite/:invite_id/:status",
  authMiddleware,
  staffController.acceptInvite
);

export default userRouter;
