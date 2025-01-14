/*
  Warnings:

  - Added the required column `assigned_personnel` to the `Appointment` table without a default value. This is not possible if the table is not empty.
  - Added the required column `description` to the `Appointment` table without a default value. This is not possible if the table is not empty.
  - Added the required column `responsible_department` to the `Appointment` table without a default value. This is not possible if the table is not empty.
  - Added the required column `title` to the `Appointment` table without a default value. This is not possible if the table is not empty.
  - Made the column `blood_group` on table `Patient` required. This step will fail if there are existing NULL values in that column.
  - Made the column `provider_id` on table `Patient` required. This step will fail if there are existing NULL values in that column.

*/
-- CreateEnum
CREATE TYPE "Patient"."PatientStatus" AS ENUM ('active', 'inactive');

-- DropForeignKey
ALTER TABLE "Patient"."Patient" DROP CONSTRAINT "Patient_provider_id_fkey";

-- AlterTable
ALTER TABLE "Patient"."Appointment" ADD COLUMN     "assigned_personnel" TEXT NOT NULL,
ADD COLUMN     "description" TEXT NOT NULL,
ADD COLUMN     "responsible_department" TEXT NOT NULL,
ADD COLUMN     "title" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "Patient"."Patient" ADD COLUMN     "status" "Patient"."PatientStatus" NOT NULL DEFAULT 'active',
ALTER COLUMN "blood_group" SET NOT NULL,
ALTER COLUMN "provider_id" SET NOT NULL;

-- AddForeignKey
ALTER TABLE "Patient"."Patient" ADD CONSTRAINT "Patient_provider_id_fkey" FOREIGN KEY ("provider_id") REFERENCES "Provider"."Provider"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
