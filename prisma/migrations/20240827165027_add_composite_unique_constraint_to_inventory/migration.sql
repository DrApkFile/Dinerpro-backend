/*
  Warnings:

  - A unique constraint covering the columns `[provider_id,itemName,brand]` on the table `Inventory` will be added. If there are existing duplicate values, this will fail.

*/
-- DropIndex
DROP INDEX "Inventory"."Inventory_provider_id_key";

-- CreateIndex
CREATE UNIQUE INDEX "Inventory_provider_id_itemName_brand_key" ON "Inventory"."Inventory"("provider_id", "itemName", "brand");
