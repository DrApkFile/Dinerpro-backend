/*
  Warnings:

  - A unique constraint covering the columns `[emergencyContactId]` on the table `Patient` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[spouseDetailsId]` on the table `Patient` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "SpouseDetails";

-- AlterTable
ALTER TABLE "Patient"."Patient" ADD COLUMN     "customDetails" JSONB DEFAULT '{}',
ADD COLUMN     "emergencyContactId" TEXT,
ADD COLUMN     "spouseDetailsId" TEXT;

-- CreateTable
CREATE TABLE "Patient"."EmergencyContact" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "relationship" TEXT NOT NULL,
    "phoneNumber" TEXT NOT NULL,
    "emailAddress" TEXT,
    "patientId" TEXT NOT NULL,

    CONSTRAINT "EmergencyContact_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Patient"."SpouseDetails" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "phoneNumber" TEXT NOT NULL,
    "emailAddress" TEXT,
    "patientId" TEXT NOT NULL,

    CONSTRAINT "SpouseDetails_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "EmergencyContact_id_key" ON "Patient"."EmergencyContact"("id");

-- CreateIndex
CREATE UNIQUE INDEX "EmergencyContact_patientId_key" ON "Patient"."EmergencyContact"("patientId");

-- CreateIndex
CREATE UNIQUE INDEX "SpouseDetails_id_key" ON "Patient"."SpouseDetails"("id");

-- CreateIndex
CREATE UNIQUE INDEX "SpouseDetails_patientId_key" ON "Patient"."SpouseDetails"("patientId");

-- CreateIndex
CREATE UNIQUE INDEX "Patient_emergencyContactId_key" ON "Patient"."Patient"("emergencyContactId");

-- CreateIndex
CREATE UNIQUE INDEX "Patient_spouseDetailsId_key" ON "Patient"."Patient"("spouseDetailsId");

-- AddForeignKey
ALTER TABLE "Patient"."EmergencyContact" ADD CONSTRAINT "EmergencyContact_patientId_fkey" FOREIGN KEY ("patientId") REFERENCES "Patient"."Patient"("patient_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Patient"."SpouseDetails" ADD CONSTRAINT "SpouseDetails_patientId_fkey" FOREIGN KEY ("patientId") REFERENCES "Patient"."Patient"("patient_id") ON DELETE RESTRICT ON UPDATE CASCADE;
