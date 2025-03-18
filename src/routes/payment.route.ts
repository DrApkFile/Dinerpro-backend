import { Router } from "express";
import PaymentController from "../controllers/payment.controller";
import { authMiddleware } from "../middleware/auth.middleware";

const router = Router();
const controller = new PaymentController();

router.get("/", authMiddleware, controller.getAllPayments);
router.get("/:payment_id", authMiddleware, controller.getPaymentById);
router.post("/", authMiddleware, controller.createPayment);
router.put("/:payment_id", authMiddleware, controller.updatePayment);
router.delete("/:payment_id", authMiddleware, controller.deletePayment);
router.post("/initialize", authMiddleware, controller.initializePayment);

export default router;
