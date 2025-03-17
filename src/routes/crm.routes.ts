import express from "express";
import CRMController from "../modules/crm/crm.controller";

const crmController = new CRMController();
const crmRouter = express.Router();

crmRouter.post("/customers", crmController.createCustomer);
crmRouter.get("/customers", crmController.getAllCustomers);
crmRouter.patch("/customers/:id", crmController.updateCustomer);
crmRouter.delete("/customers/:id", crmController.deleteCustomer);

export default crmRouter;