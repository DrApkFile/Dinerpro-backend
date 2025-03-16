import express from "express";
import { validateJwt, checkRole, validateReqBody } from "../middleware";
import {
  PatientController,
  ProviderController,
  StaffController,
  UserController,
} from "../controllers";
import { createProviderSchema } from "../validations";
import InventoryController from "../modules/manager/inventory/inventory.controller";
import ProcurementController from "../modules/manager/procurements/procurement.controller";
import CRMController from "../modules/crm/crm.controller";

const providerController = new ProviderController();
const userController = new UserController();
const staffController = new StaffController();
const inventoryController = new InventoryController();
const procurementController = new ProcurementController();
const crmController = new CRMController();
const patientController = new PatientController();

const adminRouter = express.Router();

adminRouter.use(validateJwt(), checkRole(["admin"]));

adminRouter.post(
  "/provider",
  validateReqBody(createProviderSchema),
  providerController.createProvider
);

adminRouter.get("/me", userController.getMe);
adminRouter.get("/users", userController.getAll);
adminRouter.get("/providers", providerController.getAll);
adminRouter.get("/staffs", staffController.getAll);
adminRouter.get("/inventory", inventoryController.getAll);
adminRouter.get("/procurements", procurementController.getAll);
adminRouter.get("/procurements/:id", procurementController.getProcurementByID);
adminRouter.post("/procurements", procurementController.createProcurement);
adminRouter.post("/procurements/:inventory_id", procurementController.createProcurementByInventoryID);
adminRouter.patch("/procurements/:id", procurementController.updateProcurement);
adminRouter.delete("/procurements/:id", procurementController.deleteProcurement);
adminRouter.get("/patients", patientController.getAll);

// CRM Endpoints for managing customers
adminRouter.post("/customers", crmController.createCustomer);
adminRouter.get("/customers", crmController.getAllCustomers);
adminRouter.patch("/customers/:id", crmController.updateCustomer);
adminRouter.delete("/customers/:id", crmController.deleteCustomer);

export default adminRouter;