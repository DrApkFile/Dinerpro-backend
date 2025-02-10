-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "PrescriptionMain";

-- CreateTable
CREATE TABLE "PrescriptionMain"."PrescriptionMain" (
    "id" TEXT NOT NULL,
    "providerId" TEXT NOT NULL,
    "patientId" TEXT NOT NULL,
    "chiefComplaints" TEXT NOT NULL,
    "onExamination" TEXT NOT NULL,
    "diagnosis" TEXT NOT NULL,
    "drugDetails" JSONB NOT NULL,
    "instructions" JSONB NOT NULL,
    "status" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "PrescriptionMain_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "PrescriptionMain_id_key" ON "PrescriptionMain"."PrescriptionMain"("id");
