import express from "express";
import { validateJwt, validateReqBody } from "../../../middleware";
import DispensaryCounterController from "./dispensaryCounter.controller";
import {
  addItemToCounterSchema,
  addItemToCounterByInventoryIDSchema,
  updateItemOnCounterSchema,
} from "../../../validations";
import { authMiddleware } from "@/src/middleware/auth.middleware";


const dispensaryCounterController = new DispensaryCounterController();

const router = express.Router();
// router.use(validateJwt());

router.get("/", authMiddleware, dispensaryCounterController.getAll);
router.get("/:id", authMiddleware, dispensaryCounterController.getItemByID);
router.get(
  "/item/:inventoryId",
  authMiddleware,
  dispensaryCounterController.getItemByInventoryID
);


router.post(
  "/",
  validateReqBody(addItemToCounterSchema),
  authMiddleware,
  dispensaryCounterController.addItem
);
router.post(
  "/inventory",
  validateReqBody(addItemToCounterByInventoryIDSchema),
  authMiddleware,
  dispensaryCounterController.addItemByInventoryID
);
router.put(
  "/item/:id",
  validateReqBody(updateItemOnCounterSchema),
  authMiddleware,
  dispensaryCounterController.updateItemOnCounter
);

export default router;
