/*
  Warnings:

  - A unique constraint covering the columns `[email]` on the table `Patient` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[email]` on the table `Staff` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `email` to the `Patient` table without a default value. This is not possible if the table is not empty.
  - Added the required column `email` to the `Staff` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Patient"."Patient" ADD COLUMN     "email" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "Provider"."Staff" ADD COLUMN     "email" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "Patient_email_key" ON "Patient"."Patient"("email");

-- CreateIndex
CREATE UNIQUE INDEX "Staff_email_key" ON "Provider"."Staff"("email");
