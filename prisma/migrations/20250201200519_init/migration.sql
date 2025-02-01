/*
  Warnings:

  - You are about to drop the column `responsible_department` on the `Appointment` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Patient"."Appointment" DROP COLUMN "responsible_department";

-- CreateTable
CREATE TABLE "Patient"."ResponsibleDepartment" (
    "id" SERIAL NOT NULL,
    "status" BOOLEAN NOT NULL,
    "tag" TEXT NOT NULL,
    "appointment_id" TEXT NOT NULL,

    CONSTRAINT "ResponsibleDepartment_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "Patient"."ResponsibleDepartment" ADD CONSTRAINT "ResponsibleDepartment_appointment_id_fkey" FOREIGN KEY ("appointment_id") REFERENCES "Patient"."Appointment"("appointment_id") ON DELETE RESTRICT ON UPDATE CASCADE;
