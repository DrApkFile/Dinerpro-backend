/*
  Warnings:

  - Made the column `inventory_id` on table `Procurement` required. This step will fail if there are existing NULL values in that column.

*/
-- DropForeignKey
ALTER TABLE "Inventory"."Procurement" DROP CONSTRAINT "Procurement_inventory_id_fkey";

-- AlterTable
ALTER TABLE "Inventory"."Procurement" ALTER COLUMN "inventory_id" SET NOT NULL;

-- AddForeignKey
ALTER TABLE "Inventory"."Procurement" ADD CONSTRAINT "Procurement_inventory_id_fkey" FOREIGN KEY ("inventory_id") REFERENCES "Inventory"."Inventory"("inventory_id") ON DELETE RESTRICT ON UPDATE CASCADE;
