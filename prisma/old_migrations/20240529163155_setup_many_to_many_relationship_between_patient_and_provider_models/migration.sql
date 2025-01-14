/*
  Warnings:

  - You are about to drop the column `provider_id` on the `Patient` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "Patient"."Patient" DROP CONSTRAINT "Patient_provider_id_fkey";

-- AlterTable
ALTER TABLE "Patient"."Patient" DROP COLUMN "provider_id";

-- CreateTable
CREATE TABLE "Patient"."_PatientToProvider" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL
);

-- CreateIndex
CREATE UNIQUE INDEX "_PatientToProvider_AB_unique" ON "Patient"."_PatientToProvider"("A", "B");

-- CreateIndex
CREATE INDEX "_PatientToProvider_B_index" ON "Patient"."_PatientToProvider"("B");

-- AddForeignKey
ALTER TABLE "Patient"."_PatientToProvider" ADD CONSTRAINT "_PatientToProvider_A_fkey" FOREIGN KEY ("A") REFERENCES "Patient"."Patient"("patient_id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Patient"."_PatientToProvider" ADD CONSTRAINT "_PatientToProvider_B_fkey" FOREIGN KEY ("B") REFERENCES "Provider"."Provider"("id") ON DELETE CASCADE ON UPDATE CASCADE;
