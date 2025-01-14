/*
  Warnings:

  - You are about to drop the column `attendance_id` on the `Staff` table. All the data in the column will be lost.
  - You are about to drop the column `engagement_period` on the `Staff` table. All the data in the column will be lost.

*/
-- DropIndex
DROP INDEX "Provider"."Staff_provider_id_key";

-- AlterTable
ALTER TABLE "Provider"."Staff" DROP COLUMN "attendance_id",
DROP COLUMN "engagement_period",
ADD COLUMN     "engagement_end" TIMESTAMP(3);

-- CreateTable
CREATE TABLE "Provider"."StaffInvitation" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "provider_id" TEXT NOT NULL,
    "status" "Provider"."ApprovalStatus" NOT NULL DEFAULT 'pending',
    "invitedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "respondedAt" TIMESTAMP(3),

    CONSTRAINT "StaffInvitation_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "StaffInvitation_id_key" ON "Provider"."StaffInvitation"("id");

-- AddForeignKey
ALTER TABLE "Provider"."StaffInvitation" ADD CONSTRAINT "StaffInvitation_provider_id_fkey" FOREIGN KEY ("provider_id") REFERENCES "Provider"."Provider"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
