import express from "express";
import { checkRole, validateJwt, validateReqBody } from "../../../middleware";
import { createClientSchema, updateClientSchema } from "../../../validations/client.validation";
import ClientController from "./client.controller";

const clientController = new ClientController();

const clientRouter = express.Router();
clientRouter.use(validateJwt(), checkRole(["provider"]));

clientRouter.get("/", clientController.getAll);
clientRouter.get("/:id", clientController.getClient);
clientRouter.post("/", validateReqBody(createClientSchema), clientController.createClient);
clientRouter.patch("/:id", validateReqBody(updateClientSchema), clientController.updateClient);
clientRouter.delete("/:id", clientController.deleteClient);

export default clientRouter;