import express from "express";
import { validateJwt, checkRole } from "../middleware";m "../controllers";
import { BillingController } from "../controllers";
  validateJwt,
const billingController = new BillingController();
const billingRouter = express.Router();
  checkProviderType,
billingRouter.use(validateJwt, checkRole);
} from "../middleware";
billingRouter.get("/get-all-invoices", billingController.getAllInvoices);
billingRouter.get("/get-invoice/:invoice_id", billingController.getInvoiceById);
billingRouter.post("/create-invoice", billingController.createInvoice);
billingRouter.patch("/:invoice_id", billingController.updateInvoice);
billingRouter.delete("/:invoice_id", billingController.deleteInvoice);
  updateMedicalHistorySchema,
export default billingRouter;
  createNoteSchema,
  updateNoteSchema,
  fetchAllDocumentsSchema,
  createDocumentSchema,
  updateDocumentSchema,
  fetchAllAppointmentsSchema,
  createAppointmentSchema,
  updateAppointmentSchema,
  fetchAppointmentSchema,
  fetchAppointmentsForPatientSchema,
  fetchAppointmentForPatientSchema,
} from "../validations";
import {
  DocumentController,
  MedicalHistoryController,
  NoteController,
} from "../modules/patient/controllers";

const patientController = new PatientController();
const medicalHistoryController = new MedicalHistoryController();
const noteController = new NoteController();
const documentController = new DocumentController();
const appointmentController = new AppointmentController();

const patientRouter = express.Router();

patientRouter.use(validateJwt, checkRole, checkProviderType);

// Patient specific routes
patientRouter.get("/me", patientController.getMyPatients);
patientRouter.get("/:id", patientController.getPatientById);
patientRouter.post(
  "/",
  validateReqBody(createNewPatientSchema),
  patientController.createPatient
);
patientRouter.patch(
  "/:id",
  validateReqBody(updatePatientSchema),
  patientController.updatePatient
);

// Medical history  routes
patientRouter.get(
  "/:patient_id/medical-history",
  // validateParams(fetchAllMedicalHistorySchema),
  medicalHistoryController.getMedicalHistory
);
patientRouter.post(
  "/:patient_id/medical-history",
  validateReqBody(createMedicalHistorySchema),
  medicalHistoryController.createMedicalHistory
);
patientRouter.patch(
  "/:patient_id/medical-history/:medical_history_id",
  // validateReqBody(updateMedicalHistorySchema),
  medicalHistoryController.updateMedicalHistory
);

// Note routes
patientRouter.get(
  "/:patient_id/note",
  // validateParams(fetchAllNotesSchema),
  noteController.getNotes
);
patientRouter.post(
  "/:patient_id/note",
  validateReqBody(createNoteSchema),
  noteController.createNote
);
patientRouter.patch(
  "/:patient_id/note/:note_id",
  // validateReqBody(updateNoteSchema),
  noteController.updateNote
);

// Document routes
patientRouter.get(
  "/:patient_id/document",
  validateParams(fetchAllDocumentsSchema),
  documentController.getDocuments
);
patientRouter.post(
  "/:patient_id/document",
  validateReqBody(createDocumentSchema),
  documentController.createDocument
);
patientRouter.patch(
  "/:patient_id/document/:document_id",
  validateReqBody(updateDocumentSchema),
  documentController.updateDocument
);

/* APPOINTMENT ROUTE */
patientRouter.get(
  "/:patient_id/appointment/:appointment_id",
  appointmentController.getAppointmentByPatientAndId
);
patientRouter.get(
  "/:patient_id/appointment",
  appointmentController.getAppointmentsByPatientId
);
patientRouter.patch(
  "/:patient_id/update-appointment/:id",
  validateReqBody(updateAppointmentSchema),
  appointmentController.updateAppointment
);
patientRouter.post(
  "/create-appointment",
  validateReqBody(createAppointmentSchema),
  appointmentController.createAppointmentForPatient
);

export default patientRouter;
