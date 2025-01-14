/*
  Warnings:

  - Added the required column `inventory_id` to the `Procurement` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Inventory"."Procurement" ADD COLUMN     "inventory_id" TEXT NOT NULL;

-- AddForeignKey
ALTER TABLE "Inventory"."Procurement" ADD CONSTRAINT "Procurement_inventory_id_fkey" FOREIGN KEY ("inventory_id") REFERENCES "Inventory"."Inventory"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
