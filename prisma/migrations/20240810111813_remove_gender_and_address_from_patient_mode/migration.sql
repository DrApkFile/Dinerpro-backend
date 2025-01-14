/*
  Warnings:

  - You are about to drop the column `address` on the `Patient` table. All the data in the column will be lost.
  - You are about to drop the column `gender` on the `Patient` table. All the data in the column will be lost.
  - You are about to drop the column `refreshTokens` on the `Provider` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Patient"."Patient" DROP COLUMN "address",
DROP COLUMN "gender";

-- AlterTable
ALTER TABLE "Provider"."Provider" DROP COLUMN "refreshTokens";
