/*
  Warnings:

  - Added the required column `token` to the `StaffInvitation` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Provider"."StaffInvitation" ADD COLUMN     "token" TEXT NOT NULL;
