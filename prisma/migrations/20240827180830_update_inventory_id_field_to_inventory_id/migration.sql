/*
  Warnings:

  - You are about to drop the column `inventoryId` on the `Inventory` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[inventory_id]` on the table `Inventory` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `inventory_id` to the `Inventory` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX "Inventory"."Inventory_inventoryId_key";

-- AlterTable
ALTER TABLE "Inventory"."Inventory" DROP COLUMN "inventoryId",
ADD COLUMN     "inventory_id" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "Inventory_inventory_id_key" ON "Inventory"."Inventory"("inventory_id");
