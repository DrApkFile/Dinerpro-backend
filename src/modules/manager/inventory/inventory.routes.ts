import express from "express";
import { checkRole, validateJwt, validateReqBody } from "../../../middleware";
import { createProductSchema, updateProductSchema } from "../../../validations";
import InventoryController from "./inventory.controller";

const inventoryController = new InventoryController();

const inventoryRouter = express.Router();
inventoryRouter.use(validateJwt(), checkRole(["provider"]));

inventoryRouter.get("/me", inventoryController.getMyProducts);
inventoryRouter.get("/:id", inventoryController.getProduct);
inventoryRouter.get(
  "/view/:inventory_id",
  inventoryController.getProductByInventoryID
);
inventoryRouter.post(
  "/",
  validateReqBody(createProductSchema),
  inventoryController.createProduct
);
inventoryRouter.patch(
  "/:id",
  validateReqBody(updateProductSchema),
  inventoryController.updateProduct
);
inventoryRouter.delete("/:id", inventoryController.deleteProduct);

export default inventoryRouter;
