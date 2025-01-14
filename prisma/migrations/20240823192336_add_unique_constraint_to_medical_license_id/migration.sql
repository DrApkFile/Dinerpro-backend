/*
  Warnings:

  - A unique constraint covering the columns `[provider_name]` on the table `Provider` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[medical_license_id]` on the table `Provider` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "Provider_provider_name_key" ON "Provider"."Provider"("provider_name");

-- CreateIndex
CREATE UNIQUE INDEX "Provider_medical_license_id_key" ON "Provider"."Provider"("medical_license_id");
