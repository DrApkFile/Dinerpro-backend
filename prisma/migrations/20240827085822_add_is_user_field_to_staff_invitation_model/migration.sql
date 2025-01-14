/*
  Warnings:

  - Added the required column `is_user` to the `StaffInvitation` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Provider"."StaffInvitation" ADD COLUMN     "is_user" BOOLEAN NOT NULL;
