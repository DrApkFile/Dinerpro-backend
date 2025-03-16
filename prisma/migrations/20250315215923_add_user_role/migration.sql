/*
  Warnings:

  - You are about to drop the column `type` on the `User` table. All the data in the column will be lost.

*/
-- CreateEnum
CREATE TYPE "User"."UserRole" AS ENUM ('CORPORATE_ORGANIZATION', 'PATIENT');

-- AlterTable
ALTER TABLE "User"."User" DROP COLUMN "type",
ADD COLUMN     "role" "User"."UserRole" NOT NULL DEFAULT 'PATIENT';

-- DropEnum
DROP TYPE "User"."UserRoles";
