-- CreateTable
CREATE TABLE "Inventory"."Procurement" (
    "id" TEXT NOT NULL,
    "itemName" TEXT NOT NULL,
    "brand" TEXT NOT NULL,
    "quantityNumber" INTEGER NOT NULL,
    "quantityUnit" TEXT NOT NULL,
    "provider_id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Procurement_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Procurement_id_key" ON "Inventory"."Procurement"("id");

-- AddForeignKey
ALTER TABLE "Inventory"."Procurement" ADD CONSTRAINT "Procurement_provider_id_fkey" FOREIGN KEY ("provider_id") REFERENCES "Provider"."Provider"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
