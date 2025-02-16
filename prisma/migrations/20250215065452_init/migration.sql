-- AlterTable
ALTER TABLE "Patient"."Invoice" ADD COLUMN     "provider_id" TEXT;

-- AddForeignKey
ALTER TABLE "Patient"."Invoice" ADD CONSTRAINT "Invoice_provider_id_fkey" FOREIGN KEY ("provider_id") REFERENCES "Provider"."Provider"("id") ON DELETE SET NULL ON UPDATE CASCADE;
