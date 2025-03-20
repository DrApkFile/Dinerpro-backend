/*
  Warnings:

  - You are about to drop the `DispensaryCounter` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropTable
DROP TABLE "Patient"."DispensaryCounter";

-- CreateTable
CREATE TABLE "DispensaryCounter"."DispensaryCounter" (
    "id" TEXT NOT NULL,
    "inventoryId" TEXT NOT NULL,
    "pharmacyId" TEXT NOT NULL,
    "itemName" TEXT,
    "category" TEXT,
    "brand" TEXT,
    "dosageStrengthNumber" INTEGER,
    "dosageStrengthUnit" TEXT,
    "quantity" INTEGER,
    "price" INTEGER,
    "picture" TEXT,
    "available" BOOLEAN NOT NULL,

    CONSTRAINT "DispensaryCounter_pkey" PRIMARY KEY ("id")
);
