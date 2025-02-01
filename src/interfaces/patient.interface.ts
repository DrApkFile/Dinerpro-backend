// import { IPrescriptions } from "./inbounds.interface";
import { PatientStatus } from "@prisma/client";

export interface IPatient {
  patient_id?: string;
  national_id?: string;
  patient_fullname: string;
  patient_contact: string;
  gender: "male" | "female";
  age: number;
  pulse: string;
  weight: string;
  height: string;
  systolic: string;
  diastolic: string;
  temperature: string;
  sugar_level: string;
  insurance_provider: string;
  insurance_number: string;
  blood_group: string;
  status: PatientStatus;
  // appointments?: string[];
  documents?: IDocument[];
  medicalHistory?: IMedicalHistory[];
  notes?: INotes[];
  // prescriptions?: IPrescriptions[];
  // invoice?: string[];
  // user_id: string;
  provider_id: string;
}

export interface IAppointment {
  appointment_id?: string;
  title: string;
  description: string;
  responsible_department?: {
    id?: number;
    status: boolean;
    tag: string;
  }[];
  frequency: string;
  start_date: Date;
  end_date: Date;
  type: string;
  status: PatientStatus;
  assigned_personnel: string;
  patient_id: string;
  provider_id: string;
}

export interface IDocument {
  document_id: string;
  title: string;
  description: string;
  document_upload_url: string;
  patient_id: string;
}

export interface IMedicalHistory {
  patient_id: string;
  medical_history_id?: string;
  hospitalized: boolean;
  doctors_care: boolean;
  administered_medication: boolean;
  allergies: string[];
  hereditary_conditions: string[];
  smoker: boolean;
  drinker: boolean;
  pregnant: boolean;
  weight_change: boolean;
  preExisiting_conditions: string[];
}

export interface INotes {
  note_id?: string;
  title: string;
  chief_complaints: string;
  on_investigation: string;
  diagnosis: string;
  treatment: string;
  patient_id: string;
}
