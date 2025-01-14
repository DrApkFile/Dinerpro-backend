/*
  Warnings:

  - Added the required column `address` to the `Patient` table without a default value. This is not possible if the table is not empty.
  - Added the required column `age` to the `Patient` table without a default value. This is not possible if the table is not empty.
  - Added the required column `diastolic` to the `Patient` table without a default value. This is not possible if the table is not empty.
  - Added the required column `first_name` to the `Patient` table without a default value. This is not possible if the table is not empty.
  - Added the required column `gender` to the `Patient` table without a default value. This is not possible if the table is not empty.
  - Added the required column `height` to the `Patient` table without a default value. This is not possible if the table is not empty.
  - Added the required column `insurance_number` to the `Patient` table without a default value. This is not possible if the table is not empty.
  - Added the required column `insurance_provider` to the `Patient` table without a default value. This is not possible if the table is not empty.
  - Added the required column `last_name` to the `Patient` table without a default value. This is not possible if the table is not empty.
  - Added the required column `pulse` to the `Patient` table without a default value. This is not possible if the table is not empty.
  - Added the required column `sugar_level` to the `Patient` table without a default value. This is not possible if the table is not empty.
  - Added the required column `systolic` to the `Patient` table without a default value. This is not possible if the table is not empty.
  - Added the required column `temperature` to the `Patient` table without a default value. This is not possible if the table is not empty.
  - Added the required column `weight` to the `Patient` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Patient"."Patient" ADD COLUMN     "address" TEXT NOT NULL,
ADD COLUMN     "age" INTEGER NOT NULL,
ADD COLUMN     "diastolic" TEXT NOT NULL,
ADD COLUMN     "first_name" TEXT NOT NULL,
ADD COLUMN     "gender" TEXT NOT NULL,
ADD COLUMN     "height" TEXT NOT NULL,
ADD COLUMN     "insurance_number" TEXT NOT NULL,
ADD COLUMN     "insurance_provider" TEXT NOT NULL,
ADD COLUMN     "last_name" TEXT NOT NULL,
ADD COLUMN     "pulse" TEXT NOT NULL,
ADD COLUMN     "sugar_level" TEXT NOT NULL,
ADD COLUMN     "systolic" TEXT NOT NULL,
ADD COLUMN     "temperature" TEXT NOT NULL,
ADD COLUMN     "weight" TEXT NOT NULL,
ALTER COLUMN "national_id" DROP NOT NULL;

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
    "source" TEXT NOT NULL,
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

-- CreateIndex
CREATE UNIQUE INDEX "MedicalHistory_medical_history_id_key" ON "Patient"."MedicalHistory"("medical_history_id");

-- CreateIndex
CREATE UNIQUE INDEX "Notes_note_id_key" ON "Patient"."Notes"("note_id");

-- CreateIndex
CREATE UNIQUE INDEX "Documents_document_id_key" ON "Patient"."Documents"("document_id");

-- CreateIndex
CREATE UNIQUE INDEX "Invoice_invoice_id_key" ON "Patient"."Invoice"("invoice_id");

-- AddForeignKey
ALTER TABLE "Patient"."MedicalHistory" ADD CONSTRAINT "MedicalHistory_patient_id_fkey" FOREIGN KEY ("patient_id") REFERENCES "Patient"."Patient"("patient_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Patient"."Notes" ADD CONSTRAINT "Notes_patient_id_fkey" FOREIGN KEY ("patient_id") REFERENCES "Patient"."Patient"("patient_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Patient"."Documents" ADD CONSTRAINT "Documents_patient_id_fkey" FOREIGN KEY ("patient_id") REFERENCES "Patient"."Patient"("patient_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Patient"."Invoice" ADD CONSTRAINT "Invoice_patient_id_fkey" FOREIGN KEY ("patient_id") REFERENCES "Patient"."Patient"("patient_id") ON DELETE RESTRICT ON UPDATE CASCADE;
