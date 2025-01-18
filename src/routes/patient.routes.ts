import express from "express";
import { PatientController } from "../controllers";
import {
  validateJwt,
  validateReqBody,
  checkRole,
  checkProviderType,
  validateParams,
} from "../middleware";
import {
  createNewPatientSchema,
  updatePatientSchema,
  fetchAllMedicalHistorySchema,
  createMedicalHistorySchema,
  updateMedicalHistorySchema,
  fetchAllNotesSchema,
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
  AppointmentController,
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

patientRouter.use(
  validateJwt(),
  checkRole(["provider", "admin"]),
  checkProviderType("hospital")
);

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

// Appointment routes
patientRouter.get(
  "/:patient_id/appointment",
  validateParams(fetchAppointmentsForPatientSchema),
  appointmentController.getAppointmentsForPatient
);
patientRouter.get(
  "/:patient_id/appointment/:appointment_id",
  validateParams(fetchAppointmentForPatientSchema),
  appointmentController.getAppointmentForPatient
);
patientRouter.post(
  "/:patient_id/appointment",
  validateReqBody(createAppointmentSchema),
  appointmentController.createAppointment
);
patientRouter.patch(
  "/:patient_id/appointment/:appointment_id",
  validateReqBody(updateAppointmentSchema),
  appointmentController.updateAppointment
);

export default patientRouter;
