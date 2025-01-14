/*
  Warnings:

  - You are about to drop the column `email` on the `Staff` table. All the data in the column will be lost.

*/
-- DropIndex
DROP INDEX "Provider"."Staff_email_key";

-- AlterTable
ALTER TABLE "Provider"."Staff" DROP COLUMN "email";
