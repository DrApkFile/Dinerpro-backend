/*
  Warnings:

  - The `status` column on the `StaffInvitation` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- AlterTable
ALTER TABLE "Provider"."StaffInvitation" DROP COLUMN "status",
ADD COLUMN     "status" "Provider"."InviteStatus" NOT NULL DEFAULT 'pending';
