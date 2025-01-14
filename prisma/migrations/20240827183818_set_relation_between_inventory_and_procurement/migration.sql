-- DropForeignKey
ALTER TABLE "Inventory"."Procurement" DROP CONSTRAINT "Procurement_inventory_id_fkey";

-- AlterTable
ALTER TABLE "Inventory"."Procurement" ALTER COLUMN "inventory_id" DROP NOT NULL;

-- AddForeignKey
ALTER TABLE "Inventory"."Procurement" ADD CONSTRAINT "Procurement_inventory_id_fkey" FOREIGN KEY ("inventory_id") REFERENCES "Inventory"."Inventory"("inventory_id") ON DELETE SET NULL ON UPDATE CASCADE;
