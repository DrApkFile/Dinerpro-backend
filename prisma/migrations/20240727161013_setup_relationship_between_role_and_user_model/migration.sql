/*
  Warnings:

  - You are about to drop the column `address` on the `Provider` table. All the data in the column will be lost.
  - You are about to drop the column `role_id` on the `User` table. All the data in the column will be lost.
  - Added the required column `provider_address` to the `Provider` table without a default value. This is not possible if the table is not empty.
  - Made the column `provider_type` on table `Provider` required. This step will fail if there are existing NULL values in that column.

*/
-- DropForeignKey
ALTER TABLE "User"."User" DROP CONSTRAINT "User_role_id_fkey";

-- AlterTable
ALTER TABLE "Provider"."Provider" DROP COLUMN "address",
ADD COLUMN     "provider_address" TEXT NOT NULL,
ALTER COLUMN "provider_type" SET NOT NULL;

-- AlterTable
ALTER TABLE "User"."Role" ALTER COLUMN "name" SET DEFAULT 'user';

-- AlterTable
ALTER TABLE "User"."User" DROP COLUMN "role_id";

-- CreateTable
CREATE TABLE "User"."_UserRoles" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL
);

-- CreateIndex
CREATE UNIQUE INDEX "_UserRoles_AB_unique" ON "User"."_UserRoles"("A", "B");

-- CreateIndex
CREATE INDEX "_UserRoles_B_index" ON "User"."_UserRoles"("B");

-- AddForeignKey
ALTER TABLE "User"."_UserRoles" ADD CONSTRAINT "_UserRoles_A_fkey" FOREIGN KEY ("A") REFERENCES "User"."Role"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "User"."_UserRoles" ADD CONSTRAINT "_UserRoles_B_fkey" FOREIGN KEY ("B") REFERENCES "User"."User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
