import Joi from "joi";

export const createNewPatientSchema = Joi.object({
  patient_fullname: Joi.string().trim().required(),
  patient_contact: Joi.string().trim().required(),
  gender: Joi.string().valid("male", "female", "other").required(),
  age: Joi.number().integer().min(0).required(),

  pulse: Joi.string().trim().min(1).max(20).required(),
  weight: Joi.string().trim().min(1).max(7).required(),
  height: Joi.string().trim().min(1).max(7).required(),
  systolic: Joi.string().trim().min(1).max(10).required(),
  diastolic: Joi.string().trim().min(1).max(10).required(),
  temperature: Joi.string().trim().min(1).max(10).required(),
  sugar_level: Joi.string().trim().min(1).max(10).optional(),

  insurance_provider: Joi.string().trim().min(1).max(50).optional(),
  insurance_number: Joi.string().trim().min(1).max(30).optional(),

  blood_group: Joi.string()
    .valid("A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-")
    .optional(),
  medicalHistory: Joi.array()
    .items(
      Joi.object({
        hospitalized: Joi.boolean().required(),
        doctors_care: Joi.boolean().required(),
        administered_medication: Joi.boolean().required(),
        allergies: Joi.array().items(Joi.string().trim()).default([]),
        hereditary_conditions: Joi.array()
          .items(Joi.string().trim())
          .default([]),
        smoker: Joi.boolean().required(),
        drinker: Joi.boolean().required(),
        pregnant: Joi.boolean().optional(),
        weight_change: Joi.boolean().required(),
        preExisting_conditions: Joi.array()
          .items(Joi.string().trim())
          .default([]),
      })
    )
    .optional()
    .default([]),

  emergencyContact: Joi.object({
    name: Joi.string().trim().required(),
    relationship: Joi.string().trim().required(),
    phoneNumber: Joi.string().trim().required(),
    emailAddress: Joi.string().trim().required(),
  }).optional(),

  spouseDetails: Joi.object({
    name: Joi.string().trim().required(),
    phoneNumber: Joi.string().trim().required(),
    emailAddress: Joi.string().trim().email().required(),
  }).optional(),

  customFields: Joi.array()
    .items(
      Joi.object({
        field_name: Joi.string().trim().required(),
        field_value: Joi.alternatives()
          .try(Joi.string(), Joi.number(), Joi.boolean())
          .required(),
      })
    )
    .optional()
    .default([]),
});

export const fetchAllPatientsSchema = Joi.object({
  provider_id: Joi.string().optional(),
  patientName: Joi.string().allow("").optional(),
  fromDate: Joi.string().isoDate().optional(),
  toDate: Joi.string().isoDate().optional(),
  status: Joi.string().valid("active", "inactive", "all").optional(),
  page: Joi.number().integer().min(1).optional(),
  pageSize: Joi.number().integer().min(1).max(100).optional(),
  id: Joi.string().optional(),
});

export const FetchPatientByIdSchema = Joi.object({
  id: Joi.string().min(24).required(),
  patientId: Joi.string().min(24).required(),
});

export const updatePatientSchema = Joi.object({
  age: Joi.number().optional(),
  pulse: Joi.string().min(1).max(20).optional(),
  weight: Joi.string().min(1).max(20).optional(),
  height: Joi.string().min(1).max(20).optional(),
  systolic: Joi.string().min(1).max(20).optional(),
  diastolic: Joi.string().min(1).max(20).optional(),
  temperature: Joi.string().min(1).max(20).optional(),
  sugar_level: Joi.string().min(1).max(20).optional(),
  insurance_provider: Joi.string().min(1).max(20).optional(),
  insurance_number: Joi.string().min(1).max(20).optional(),
  address: Joi.string().min(1).max(20).optional(),
  blood_group: Joi.string().min(1).max(20).optional(),
  status: Joi.string().valid("active", "inactive").optional(),
  medicalHistory: Joi.array()
    .items(
      Joi.object({
        hospitalized: Joi.boolean().optional(),
        doctors_care: Joi.boolean().optional(),
        administered_medication: Joi.boolean().optional(),
        allergies: Joi.array().items(Joi.string()).optional(),
        hereditary_conditions: Joi.array().items(Joi.string()).optional(),
        smoker: Joi.boolean().optional(),
        drinker: Joi.boolean().optional(),
        pregnant: Joi.boolean().optional(),
        weight_change: Joi.boolean().optional(),
        preExisiting_conditions: Joi.array().items(Joi.string()).optional(),
      })
    )
    .optional(),
});

export const fetchAllMedicalHistorySchema = Joi.object({
  patient_id: Joi.string().min(24).required(),
  page: Joi.number().integer().min(1).optional(),
  pageSize: Joi.number().integer().min(1).max(100).optional(),
});

export const fetchMedicalHistorySchema = Joi.object({
  patient_id: Joi.string().min(24).required(),
  medical_history_id: Joi.string().min(24).required(),
});

export const createMedicalHistorySchema = Joi.object({
  hospitalized: Joi.boolean().required(),
  doctors_care: Joi.boolean().required(),
  administered_medication: Joi.boolean().required(),
  allergies: Joi.array().items(Joi.string()).required(),
  hereditary_conditions: Joi.array().items(Joi.string()).required(),
  smoker: Joi.boolean().required(),
  drinker: Joi.boolean().required(),
  pregnant: Joi.boolean().required(),
  weight_change: Joi.boolean().required(),
  preExisiting_conditions: Joi.array().items(Joi.string()).required(),
});

export const updateMedicalHistorySchema = Joi.object({
  hospitalized: Joi.boolean().optional(),
  doctors_care: Joi.boolean().optional(),
  administered_medication: Joi.boolean().optional(),
  allergies: Joi.array().items(Joi.string()).optional(),
  hereditary_conditions: Joi.array().items(Joi.string()).optional(),
  smoker: Joi.boolean().optional(),
  drinker: Joi.boolean().optional(),
  pregnant: Joi.boolean().optional(),
  weight_change: Joi.boolean().optional(),
  preExisiting_conditions: Joi.array().items(Joi.string()).optional(),
});

export const fetchAllNotesSchema = Joi.object({
  patient_id: Joi.string().min(24).required(),
  page: Joi.number().integer().min(1).optional(),
  pageSize: Joi.number().integer().min(1).max(100).optional(),
});

export const fetchNoteSchema = Joi.object({
  patient_id: Joi.string().min(24).required(),
  note_id: Joi.string().min(24).required(),
});

export const createNoteSchema = Joi.object({
  title: Joi.string().min(1).max(30).required(),
  chief_complaints: Joi.string().min(1).max(30).required(),
  on_investigation: Joi.string().min(1).max(30).required(),
  diagnosis: Joi.string().min(1).max(30).required(),
  treatment: Joi.string().min(1).max(30).required(),
});

export const updateNoteSchema = Joi.object({
  title: Joi.string().min(1).max(30).optional(),
  chief_complaints: Joi.string().min(1).max(30).optional(),
  on_investigation: Joi.string().min(1).max(30).optional(),
  diagnosis: Joi.string().min(1).max(30).optional(),
  treatment: Joi.string().min(1).max(30).optional(),
});

export const fetchAllDocumentsSchema = Joi.object({
  page: Joi.number().integer().min(1).optional(),
  pageSize: Joi.number().integer().min(1).max(100).optional(),
  patient_id: Joi.string().min(1).max(100).optional(),
});

export const createDocumentSchema = Joi.object({
  title: Joi.string().required(),
  description: Joi.string().required(),
  document_upload_url: Joi.string().required(),
});

export const updateDocumentSchema = Joi.object({
  title: Joi.string().optional(),
  description: Joi.string().optional(),
  document_upload_url: Joi.string().optional(),
});

export const fetchAllAppointmentsSchema = Joi.object({
  page: Joi.number().integer().min(1).optional(),
  pageSize: Joi.number().integer().min(1).max(100).optional(),
});

export const fetchAppointmentSchema = Joi.object({
  appointment_id: Joi.string()
    .pattern(/^c[a-z0-9]{24}$/)
    .required(),
});

export const fetchAppointmentsForPatientSchema = Joi.object({
  patient_id: Joi.string()
    .pattern(/^c[a-z0-9]{24}$/)
    .required(),
});

export const fetchAppointmentForPatientSchema = Joi.object({
  patient_id: Joi.string()
    .pattern(/^c[a-z0-9]{24}$/)
    .required(),
  appointment_id: Joi.string()
    .pattern(/^c[a-z0-9]{24}$/)
    .required(),
});

export const createAppointmentSchema = Joi.object({
  title: Joi.string().required(),
  description: Joi.string().required(),
  responsible_departments: Joi.array()
    .items(
      Joi.object({
        status: Joi.boolean().required(),
        tag: Joi.string().required(),
      })
    )
    .required(),
  frequency: Joi.string().required(),
  start_date: Joi.date().iso().required(),
  start_time: Joi.string()
    .pattern(/^([01]\d|2[0-3]):([0-5]\d)$/)
    .required(),
  end_date: Joi.date().iso().required(),
  end_time: Joi.string()
    .pattern(/^([01]\d|2[0-3]):([0-5]\d)$/)
    .required(),
  type: Joi.string().valid("in-person", "virtual").required(),
  patient_id: Joi.string().required(),
  staff_id: Joi.string().required(),
});

export const updateAppointmentSchema = Joi.object({
  title: Joi.string().optional(),
  description: Joi.string().optional(),
  responsible_department: Joi.array().optional(),
  frequency: Joi.string().optional(),
  start_date: Joi.date().optional(),
  end_date: Joi.date().optional(),
  type: Joi.string().optional(),
  status: Joi.string().optional(),
  assigned_personnel: Joi.string().optional(),
});

export const prescriptionMainSchema = Joi.object({
  patientId: Joi.string().required(),
  chiefComplaints: Joi.string().required(),
  onExamination: Joi.string().required(),
  diagnosis: Joi.string().required(),

  drugDetails: Joi.array()
    .items(
      Joi.object({
        inventoryId: Joi.string().required(),
        description: Joi.string().required(),
        start_date: Joi.date().required(),
        end_date: Joi.date().required(),
        dosageStrengthNumber: Joi.number().required(),
        intakeQuantity: Joi.number().required(),
        intakeMeasurement: Joi.string().required(),
        consumptionFrequency: Joi.string().required(),
        mealTiming: Joi.string().required(),
      })
    )
    .min(1)
    .required(),

  instructions: Joi.object({
    availability: Joi.string().required(),
    prescriptionExpireDate: Joi.date().required(),
    numberOfPurchasesAllowed: Joi.number().optional(),
  }).required(),

  status: Joi.string().valid("pending", "active", "completed").required(),
});

export const updatePrescriptionMainSchema = Joi.object({
  patientId: Joi.string().optional(),
  chiefComplaints: Joi.string().optional(),
  onExamination: Joi.string().optional(),
  diagnosis: Joi.string().optional(),

  drugDetails: Joi.array()
    .items(
      Joi.object({
        inventoryId: Joi.string().optional(),
        description: Joi.string().optional(),
        start_date: Joi.date().optional(),
        end_date: Joi.date().optional(),
        dosageStrengthNumber: Joi.number().optional(),
        intakeQuantity: Joi.number().optional(),
        intakeMeasurement: Joi.string().optional(),
        consumptionFrequency: Joi.string().optional(),
        mealTiming: Joi.string().optional(),
      })
    )
    .optional(),

  instructions: Joi.object({
    availability: Joi.string().optional(),
    prescriptionExpireDate: Joi.date().optional(),
    numberOfPurchasesAllowed: Joi.number().optional(),
  }).optional(),

  status: Joi.string().valid("pending", "active", "completed").optional(),
});
