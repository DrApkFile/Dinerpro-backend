/*
  Warnings:

  - You are about to drop the column `appointment_date` on the `Appointment` table. All the data in the column will be lost.
  - Added the required column `frequency` to the `Appointment` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Patient"."Appointment" DROP COLUMN "appointment_date",
ADD COLUMN     "frequency" TEXT NOT NULL,
ADD COLUMN     "status" "Patient"."PatientStatus" NOT NULL DEFAULT 'active';

-- AddForeignKey
ALTER TABLE "Patient"."Appointment" ADD CONSTRAINT "Appointment_assigned_personnel_fkey" FOREIGN KEY ("assigned_personnel") REFERENCES "Provider"."Staff"("staff_id") ON DELETE RESTRICT ON UPDATE CASCADE;
