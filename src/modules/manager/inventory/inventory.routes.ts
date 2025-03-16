import express from "express";
import { checkRole, validateJwt, validateReqBody } from "../../../middleware";
import { createProductSchema, updateProductSchema } from "../../../validations";
import InventoryController from "./inventory.controller";

const inventoryController = new InventoryController();

const inventoryRouter = express.Router();
inventoryRouter.use(validateJwt(), checkRole(["provider"]));

inventoryRouter.get("/", inventoryController.getAll);
inventoryRouter.get("/:id", inventoryController.getItem);
inventoryRouter.post("/", validateReqBody(createProductSchema), inventoryController.createItem);
inventoryRouter.patch("/:id", validateReqBody(updateProductSchema), inventoryController.updateItem);
inventoryRouter.delete("/:id", inventoryController.deleteItem);

export default inventoryRouter;