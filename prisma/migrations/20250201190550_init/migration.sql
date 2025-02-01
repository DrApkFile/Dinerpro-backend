-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "Employee";

-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "Inventory";

-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "Partner";

-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "Patient";

-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "Provider";

-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "User";

-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "Vendor";

-- CreateEnum
CREATE TYPE "Provider"."ProviderType" AS ENUM ('hospital', 'lab', 'HMO', 'pharmacy');

-- CreateEnum
CREATE TYPE "Patient"."Gender" AS ENUM ('male', 'female');

-- CreateEnum
CREATE TYPE "Provider"."Status" AS ENUM ('present', 'absent', 'on_leave');

-- CreateEnum
CREATE TYPE "Provider"."LeaveType" AS ENUM ('sick', 'vacation', 'maternity', 'paternity', 'personal');

-- CreateEnum
CREATE TYPE "Provider"."ApprovalStatus" AS ENUM ('approved', 'pending', 'rejected');

-- CreateEnum
CREATE TYPE "Provider"."InviteStatus" AS ENUM ('pending', 'accept', 'reject');

-- CreateEnum
CREATE TYPE "Patient"."PatientStatus" AS ENUM ('active', 'inactive');

-- CreateEnum
CREATE TYPE "Partner"."PartnerStatus" AS ENUM ('active', 'inactive');

-- CreateTable
CREATE TABLE "User"."Role" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL DEFAULT 'user',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Role_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "User"."User" (
    "id" TEXT NOT NULL,
    "first_name" TEXT NOT NULL,
    "last_name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "address" TEXT,
    "phone_number" TEXT,
    "date_of_birth" DATE NOT NULL,
    "gender" TEXT NOT NULL,
    "refreshTokens" TEXT[],
    "resetToken" TEXT,
    "resetTokenExpires" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "patientPatient_id" TEXT,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Provider"."Provider" (
    "id" TEXT NOT NULL,
    "provider_name" TEXT NOT NULL,
    "provider_type" "Provider"."ProviderType" NOT NULL,
    "provider_address" TEXT NOT NULL,
    "medical_license_id" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Provider_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Provider"."ProviderUsers" (
    "id" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "provider_id" TEXT NOT NULL,

    CONSTRAINT "ProviderUsers_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Provider"."StaffInvitation" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "is_user" BOOLEAN NOT NULL,
    "provider_id" TEXT NOT NULL,
    "status" "Provider"."InviteStatus" NOT NULL DEFAULT 'pending',
    "invitedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "respondedAt" TIMESTAMP(3),

    CONSTRAINT "StaffInvitation_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Provider"."Staff" (
    "staff_id" TEXT NOT NULL,
    "start_date" TIMESTAMP(3) NOT NULL,
    "engagement_end" TIMESTAMP(3),
    "provider_id" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Staff_pkey" PRIMARY KEY ("staff_id")
);

-- CreateTable
CREATE TABLE "Provider"."Attendance" (
    "attendance_id" TEXT NOT NULL,
    "attendance_date" TEXT NOT NULL,
    "check_in_time" TIMESTAMP(3) NOT NULL,
    "check_out_time" TIMESTAMP(3) NOT NULL,
    "status" "Provider"."Status" NOT NULL,
    "staff_id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Attendance_pkey" PRIMARY KEY ("attendance_id")
);

-- CreateTable
CREATE TABLE "Provider"."Leave" (
    "leave_id" TEXT NOT NULL,
    "start_date" TIMESTAMP(3) NOT NULL,
    "end_date" TIMESTAMP(3) NOT NULL,
    "leave_type" "Provider"."LeaveType" NOT NULL,
    "approval_status" "Provider"."ApprovalStatus" NOT NULL,
    "staff_id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Leave_pkey" PRIMARY KEY ("leave_id")
);

-- CreateTable
CREATE TABLE "Patient"."Patient" (
    "patient_id" TEXT NOT NULL,
    "national_id" TEXT,
    "patient_fullname" TEXT NOT NULL,
    "patient_contact" TEXT NOT NULL,
    "gender" "Patient"."Gender" NOT NULL,
    "age" INTEGER NOT NULL,
    "pulse" TEXT NOT NULL,
    "weight" TEXT NOT NULL,
    "height" TEXT NOT NULL,
    "systolic" TEXT NOT NULL,
    "diastolic" TEXT NOT NULL,
    "temperature" TEXT NOT NULL,
    "sugar_level" TEXT NOT NULL,
    "insurance_provider" TEXT NOT NULL,
    "insurance_number" TEXT NOT NULL,
    "blood_group" TEXT NOT NULL,
    "status" "Patient"."PatientStatus" NOT NULL DEFAULT 'active',
    "provider_id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Patient_pkey" PRIMARY KEY ("patient_id")
);

-- CreateTable
CREATE TABLE "Patient"."MedicalHistory" (
    "medical_history_id" TEXT NOT NULL,
    "hospitalized" BOOLEAN NOT NULL,
    "doctors_care" BOOLEAN NOT NULL,
    "administered_medication" BOOLEAN NOT NULL,
    "allergies" TEXT[],
    "hereditary_conditions" TEXT[],
    "smoker" BOOLEAN NOT NULL,
    "drinker" BOOLEAN NOT NULL,
    "pregnant" BOOLEAN NOT NULL,
    "weight_change" BOOLEAN NOT NULL,
    "preExisiting_conditions" TEXT[],
    "patient_id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "MedicalHistory_pkey" PRIMARY KEY ("medical_history_id")
);

-- CreateTable
CREATE TABLE "Patient"."Notes" (
    "note_id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "chief_complaints" TEXT NOT NULL,
    "on_investigation" TEXT NOT NULL,
    "diagnosis" TEXT NOT NULL,
    "treatment" TEXT NOT NULL,
    "patient_id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Notes_pkey" PRIMARY KEY ("note_id")
);

-- CreateTable
CREATE TABLE "Patient"."Documents" (
    "document_id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "document_upload_url" TEXT NOT NULL,
    "patient_id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Documents_pkey" PRIMARY KEY ("document_id")
);

-- CreateTable
CREATE TABLE "Patient"."Invoice" (
    "invoice_id" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "department" TEXT NOT NULL,
    "amount" TEXT NOT NULL,
    "due_date" TIMESTAMP(3) NOT NULL,
    "patient_id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Invoice_pkey" PRIMARY KEY ("invoice_id")
);

-- CreateTable
CREATE TABLE "Patient"."Appointment" (
    "appointment_id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "responsible_department" TEXT NOT NULL,
    "frequency" TEXT NOT NULL,
    "start_date" TIMESTAMP(3) NOT NULL,
    "end_date" TIMESTAMP(3) NOT NULL,
    "type" TEXT NOT NULL,
    "status" "Patient"."PatientStatus" NOT NULL DEFAULT 'active',
    "assigned_personnel" TEXT NOT NULL,
    "provider_id" TEXT NOT NULL,
    "patient_id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Appointment_pkey" PRIMARY KEY ("appointment_id")
);

-- CreateTable
CREATE TABLE "Partner"."Partner" (
    "id" TEXT NOT NULL,
    "providerId" TEXT NOT NULL,
    "partnerName" TEXT NOT NULL,
    "partnerId" TEXT NOT NULL,
    "partnerType" TEXT NOT NULL,
    "partnerPhoneNumber" TEXT NOT NULL,
    "partnerEmail" TEXT NOT NULL,
    "contactPersonName" TEXT NOT NULL,
    "contactPersonNumber" TEXT NOT NULL,
    "contactPersonEmail" TEXT NOT NULL,
    "status" "Partner"."PartnerStatus" NOT NULL DEFAULT 'active',
    "note" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Partner_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Patient"."Prescription" (
    "prescription_id" TEXT NOT NULL,
    "medication" TEXT NOT NULL,
    "dosage" TEXT NOT NULL,
    "patient_id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Prescription_pkey" PRIMARY KEY ("prescription_id")
);

-- CreateTable
CREATE TABLE "Inventory"."Inventory" (
    "id" TEXT NOT NULL,
    "inventory_id" TEXT NOT NULL,
    "itemName" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "brand" TEXT NOT NULL,
    "dosageStrengthNumber" INTEGER NOT NULL,
    "dosageStrengthUnit" TEXT NOT NULL,
    "quantity" INTEGER NOT NULL,
    "price" INTEGER NOT NULL,
    "alert" BOOLEAN NOT NULL DEFAULT true,
    "alertQuantity" INTEGER,
    "provider_id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Inventory_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Inventory"."Procurement" (
    "id" TEXT NOT NULL,
    "inventory_id" TEXT NOT NULL,
    "itemName" TEXT NOT NULL,
    "brand" TEXT NOT NULL,
    "quantityNumber" INTEGER NOT NULL,
    "quantityUnit" TEXT NOT NULL,
    "provider_id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Procurement_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "User"."_UserRoles" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL
);

-- CreateIndex
CREATE UNIQUE INDEX "Role_id_key" ON "User"."Role"("id");

-- CreateIndex
CREATE UNIQUE INDEX "Role_name_key" ON "User"."Role"("name");

-- CreateIndex
CREATE UNIQUE INDEX "User_id_key" ON "User"."User"("id");

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"."User"("email");

-- CreateIndex
CREATE UNIQUE INDEX "Provider_id_key" ON "Provider"."Provider"("id");

-- CreateIndex
CREATE UNIQUE INDEX "Provider_provider_name_key" ON "Provider"."Provider"("provider_name");

-- CreateIndex
CREATE UNIQUE INDEX "Provider_medical_license_id_key" ON "Provider"."Provider"("medical_license_id");

-- CreateIndex
CREATE UNIQUE INDEX "ProviderUsers_id_key" ON "Provider"."ProviderUsers"("id");

-- CreateIndex
CREATE UNIQUE INDEX "ProviderUsers_user_id_provider_id_key" ON "Provider"."ProviderUsers"("user_id", "provider_id");

-- CreateIndex
CREATE UNIQUE INDEX "StaffInvitation_id_key" ON "Provider"."StaffInvitation"("id");

-- CreateIndex
CREATE UNIQUE INDEX "Staff_staff_id_key" ON "Provider"."Staff"("staff_id");

-- CreateIndex
CREATE UNIQUE INDEX "Staff_user_id_key" ON "Provider"."Staff"("user_id");

-- CreateIndex
CREATE UNIQUE INDEX "Attendance_attendance_id_key" ON "Provider"."Attendance"("attendance_id");

-- CreateIndex
CREATE UNIQUE INDEX "Leave_leave_id_key" ON "Provider"."Leave"("leave_id");

-- CreateIndex
CREATE UNIQUE INDEX "Patient_patient_id_key" ON "Patient"."Patient"("patient_id");

-- CreateIndex
CREATE UNIQUE INDEX "MedicalHistory_medical_history_id_key" ON "Patient"."MedicalHistory"("medical_history_id");

-- CreateIndex
CREATE UNIQUE INDEX "Notes_note_id_key" ON "Patient"."Notes"("note_id");

-- CreateIndex
CREATE UNIQUE INDEX "Documents_document_id_key" ON "Patient"."Documents"("document_id");

-- CreateIndex
CREATE UNIQUE INDEX "Invoice_invoice_id_key" ON "Patient"."Invoice"("invoice_id");

-- CreateIndex
CREATE UNIQUE INDEX "Appointment_appointment_id_key" ON "Patient"."Appointment"("appointment_id");

-- CreateIndex
CREATE UNIQUE INDEX "Partner_id_key" ON "Partner"."Partner"("id");

-- CreateIndex
CREATE UNIQUE INDEX "Prescription_prescription_id_key" ON "Patient"."Prescription"("prescription_id");

-- CreateIndex
CREATE UNIQUE INDEX "Inventory_id_key" ON "Inventory"."Inventory"("id");

-- CreateIndex
CREATE UNIQUE INDEX "Inventory_inventory_id_key" ON "Inventory"."Inventory"("inventory_id");

-- CreateIndex
CREATE UNIQUE INDEX "Inventory_provider_id_itemName_brand_key" ON "Inventory"."Inventory"("provider_id", "itemName", "brand");

-- CreateIndex
CREATE UNIQUE INDEX "Procurement_id_key" ON "Inventory"."Procurement"("id");

-- CreateIndex
CREATE UNIQUE INDEX "_UserRoles_AB_unique" ON "User"."_UserRoles"("A", "B");

-- CreateIndex
CREATE INDEX "_UserRoles_B_index" ON "User"."_UserRoles"("B");

-- AddForeignKey
ALTER TABLE "User"."User" ADD CONSTRAINT "User_patientPatient_id_fkey" FOREIGN KEY ("patientPatient_id") REFERENCES "Patient"."Patient"("patient_id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Provider"."Provider" ADD CONSTRAINT "Provider_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "User"."User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Provider"."ProviderUsers" ADD CONSTRAINT "ProviderUsers_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "User"."User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Provider"."ProviderUsers" ADD CONSTRAINT "ProviderUsers_provider_id_fkey" FOREIGN KEY ("provider_id") REFERENCES "Provider"."Provider"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Provider"."StaffInvitation" ADD CONSTRAINT "StaffInvitation_provider_id_fkey" FOREIGN KEY ("provider_id") REFERENCES "Provider"."Provider"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Provider"."Staff" ADD CONSTRAINT "Staff_provider_id_fkey" FOREIGN KEY ("provider_id") REFERENCES "Provider"."Provider"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Provider"."Staff" ADD CONSTRAINT "Staff_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "User"."User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Provider"."Attendance" ADD CONSTRAINT "Attendance_staff_id_fkey" FOREIGN KEY ("staff_id") REFERENCES "Provider"."Staff"("staff_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Provider"."Leave" ADD CONSTRAINT "Leave_staff_id_fkey" FOREIGN KEY ("staff_id") REFERENCES "Provider"."Staff"("staff_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Patient"."Patient" ADD CONSTRAINT "Patient_provider_id_fkey" FOREIGN KEY ("provider_id") REFERENCES "Provider"."Provider"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Patient"."MedicalHistory" ADD CONSTRAINT "MedicalHistory_patient_id_fkey" FOREIGN KEY ("patient_id") REFERENCES "Patient"."Patient"("patient_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Patient"."Notes" ADD CONSTRAINT "Notes_patient_id_fkey" FOREIGN KEY ("patient_id") REFERENCES "Patient"."Patient"("patient_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Patient"."Documents" ADD CONSTRAINT "Documents_patient_id_fkey" FOREIGN KEY ("patient_id") REFERENCES "Patient"."Patient"("patient_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Patient"."Invoice" ADD CONSTRAINT "Invoice_patient_id_fkey" FOREIGN KEY ("patient_id") REFERENCES "Patient"."Patient"("patient_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Patient"."Appointment" ADD CONSTRAINT "Appointment_assigned_personnel_fkey" FOREIGN KEY ("assigned_personnel") REFERENCES "Provider"."Staff"("staff_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Patient"."Appointment" ADD CONSTRAINT "Appointment_provider_id_fkey" FOREIGN KEY ("provider_id") REFERENCES "Provider"."Provider"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Patient"."Appointment" ADD CONSTRAINT "Appointment_patient_id_fkey" FOREIGN KEY ("patient_id") REFERENCES "Patient"."Patient"("patient_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Partner"."Partner" ADD CONSTRAINT "Partner_providerId_fkey" FOREIGN KEY ("providerId") REFERENCES "Provider"."Provider"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Patient"."Prescription" ADD CONSTRAINT "Prescription_patient_id_fkey" FOREIGN KEY ("patient_id") REFERENCES "Patient"."Patient"("patient_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Inventory"."Inventory" ADD CONSTRAINT "Inventory_provider_id_fkey" FOREIGN KEY ("provider_id") REFERENCES "Provider"."Provider"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Inventory"."Procurement" ADD CONSTRAINT "Procurement_inventory_id_fkey" FOREIGN KEY ("inventory_id") REFERENCES "Inventory"."Inventory"("inventory_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Inventory"."Procurement" ADD CONSTRAINT "Procurement_provider_id_fkey" FOREIGN KEY ("provider_id") REFERENCES "Provider"."Provider"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "User"."_UserRoles" ADD CONSTRAINT "_UserRoles_A_fkey" FOREIGN KEY ("A") REFERENCES "User"."Role"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "User"."_UserRoles" ADD CONSTRAINT "_UserRoles_B_fkey" FOREIGN KEY ("B") REFERENCES "User"."User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
