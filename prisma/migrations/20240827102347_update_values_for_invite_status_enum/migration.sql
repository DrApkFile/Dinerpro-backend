/*
  Warnings:

  - The values [accepted,rejected] on the enum `InviteStatus` will be removed. If these variants are still used in the database, this will fail.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "Provider"."InviteStatus_new" AS ENUM ('pending', 'accept', 'reject');
ALTER TABLE "Provider"."StaffInvitation" ALTER COLUMN "status" DROP DEFAULT;
ALTER TABLE "Provider"."StaffInvitation" ALTER COLUMN "status" TYPE "Provider"."InviteStatus_new" USING ("status"::text::"Provider"."InviteStatus_new");
ALTER TYPE "Provider"."InviteStatus" RENAME TO "InviteStatus_old";
ALTER TYPE "Provider"."InviteStatus_new" RENAME TO "InviteStatus";
DROP TYPE "Provider"."InviteStatus_old";
ALTER TABLE "Provider"."StaffInvitation" ALTER COLUMN "status" SET DEFAULT 'pending';
COMMIT;
