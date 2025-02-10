-- AddForeignKey
ALTER TABLE "PrescriptionMain"."PrescriptionMain" ADD CONSTRAINT "PrescriptionMain_providerId_fkey" FOREIGN KEY ("providerId") REFERENCES "Provider"."Provider"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PrescriptionMain"."PrescriptionMain" ADD CONSTRAINT "PrescriptionMain_patientId_fkey" FOREIGN KEY ("patientId") REFERENCES "Patient"."Patient"("patient_id") ON DELETE RESTRICT ON UPDATE CASCADE;
