import express from "express";
import { validateJwt, checkRole } from "../middleware";
import { BillingController } from "../controllers";

const billingController = new BillingController();
const billingRouter = express.Router();

billingRouter.use(validateJwt(), checkRole(["admin", "user"]));

billingRouter.get("/get-all-invoices", billingController.getAllInvoices);
billingRouter.get("/get-invoice/:invoice_id", billingController.getInvoiceById);
billingRouter.post("/create-invoice", billingController.createInvoice);
billingRouter.patch("/:invoice_id", billingController.updateInvoice);
billingRouter.delete("/:invoice_id", billingController.deleteInvoice);

export default billingRouter;
