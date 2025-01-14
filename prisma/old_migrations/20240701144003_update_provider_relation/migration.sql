/*
  Warnings:

  - You are about to drop the `_PatientToProvider` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "Patient"."Patient" DROP CONSTRAINT "Patient_user_id_fkey";

-- DropForeignKey
ALTER TABLE "Patient"."_PatientToProvider" DROP CONSTRAINT "_PatientToProvider_A_fkey";

-- DropForeignKey
ALTER TABLE "Patient"."_PatientToProvider" DROP CONSTRAINT "_PatientToProvider_B_fkey";

-- AlterTable
ALTER TABLE "Patient"."Patient" ADD COLUMN     "provider_id" TEXT,
ALTER COLUMN "user_id" DROP NOT NULL;

-- DropTable
DROP TABLE "Patient"."_PatientToProvider";

-- AddForeignKey
ALTER TABLE "Patient"."Patient" ADD CONSTRAINT "Patient_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "User"."User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Patient"."Patient" ADD CONSTRAINT "Patient_provider_id_fkey" FOREIGN KEY ("provider_id") REFERENCES "Provider"."Provider"("id") ON DELETE SET NULL ON UPDATE CASCADE;
