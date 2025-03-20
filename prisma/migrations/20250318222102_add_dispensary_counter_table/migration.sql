/*
  Warnings:

  - You are about to drop the `Prescription` table. If the table is not empty, all the data it contains will be lost.

*/
-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "Client";

-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "Customer";

-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "DispensaryCounter";

-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "Prescription";

-- DropForeignKey
ALTER TABLE "Patient"."Prescription" DROP CONSTRAINT "Prescription_patient_id_fkey";

-- DropTable
DROP TABLE "Patient"."Prescription";

-- CreateTable
CREATE TABLE "Prescription"."Prescription" (
    "id" TEXT NOT NULL,
    "date" TEXT NOT NULL,
    "uploadName" TEXT NOT NULL,
    "pharmacyName" TEXT NOT NULL,
    "dispensedStatus" TEXT NOT NULL,
    "quotedStatus" TEXT NOT NULL,
    "amount" DOUBLE PRECISION NOT NULL,
    "accepted" BOOLEAN NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "patient_id" TEXT NOT NULL,

    CONSTRAINT "Prescription_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Customer"."Customer" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "subject" TEXT NOT NULL,
    "time" TEXT NOT NULL,
    "emailBody" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Customer_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Client"."Client" (
    "id" TEXT NOT NULL,
    "clientId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "loyaltyLevel" TEXT NOT NULL,
    "purchaseCount" INTEGER NOT NULL,
    "lifetimeValue" TEXT NOT NULL,
    "status" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Client_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Patient"."DispensaryCounter" (
    "id" TEXT NOT NULL,
    "inventoryId" TEXT NOT NULL,
    "pharmacyId" TEXT NOT NULL,
    "itemName" TEXT,
    "category" TEXT,
    "brand" TEXT,
    "dosageStrengthNumber" INTEGER,
    "dosageStrengthUnit" TEXT,
    "quantity" INTEGER,
    "price" INTEGER,
    "picture" TEXT,
    "available" BOOLEAN NOT NULL,

    CONSTRAINT "DispensaryCounter_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Prescription_id_key" ON "Prescription"."Prescription"("id");

-- CreateIndex
CREATE UNIQUE INDEX "Customer_id_key" ON "Customer"."Customer"("id");

-- CreateIndex
CREATE UNIQUE INDEX "Client_clientId_key" ON "Client"."Client"("clientId");

-- AddForeignKey
ALTER TABLE "Prescription"."Prescription" ADD CONSTRAINT "Prescription_patient_id_fkey" FOREIGN KEY ("patient_id") REFERENCES "Patient"."Patient"("patient_id") ON DELETE RESTRICT ON UPDATE CASCADE;
