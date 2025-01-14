-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "Employee";

-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "Inventory";

-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "Patient";

-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "Provider";

-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "User";

-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "Vendor";

-- CreateEnum
CREATE TYPE "Provider"."ProviderType" AS ENUM ('hospital', 'lab', 'HMO', 'pharmacy');

-- CreateEnum
CREATE TYPE "Provider"."Status" AS ENUM ('present', 'absent', 'on_leave');

-- CreateEnum
CREATE TYPE "Provider"."LeaveType" AS ENUM ('sick', 'vacation', 'maternity', 'paternity', 'personal');

-- CreateEnum
CREATE TYPE "Provider"."ApprovalStatus" AS ENUM ('approved', 'pending', 'rejected');

-- CreateTable
CREATE TABLE "User"."User" (
    "id" TEXT NOT NULL,
    "first_name" TEXT NOT NULL,
    "last_name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "address" TEXT NOT NULL,
    "phone_number" TEXT NOT NULL,
    "date_of_birth" DATE NOT NULL,
    "gender" TEXT NOT NULL,
    "refreshTokens" TEXT[],
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "patientId" TEXT,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Provider"."Provider" (
    "id" TEXT NOT NULL,
    "provider_name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "provider_type" "Provider"."ProviderType" NOT NULL,
    "address" TEXT NOT NULL,
    "medical_license_id" TEXT NOT NULL,
    "refreshTokens" TEXT[],
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Provider_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Provider"."Staff" (
    "staff_id" TEXT NOT NULL,
    "start_date" TIMESTAMP(3) NOT NULL,
    "engagement_period" TIMESTAMP(3) NOT NULL,
    "attendance_id" TEXT NOT NULL,
    "provider_id" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Staff_pkey" PRIMARY KEY ("staff_id")
);

-- CreateTable
CREATE TABLE "Provider"."Attendance" (
    "attendance_id" TEXT NOT NULL,
    "attendance_date" TEXT NOT NULL,
    "check_in_time" TIMESTAMP(3) NOT NULL,
    "check_out_time" TIMESTAMP(3) NOT NULL,
    "status" "Provider"."Status" NOT NULL,
    "staff_id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Attendance_pkey" PRIMARY KEY ("attendance_id")
);

-- CreateTable
CREATE TABLE "Provider"."Leave" (
    "leave_id" TEXT NOT NULL,
    "start_date" TIMESTAMP(3) NOT NULL,
    "end_date" TIMESTAMP(3) NOT NULL,
    "leave_type" "Provider"."LeaveType" NOT NULL,
    "approval_status" "Provider"."ApprovalStatus" NOT NULL,
    "staff_id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Leave_pkey" PRIMARY KEY ("leave_id")
);

-- CreateTable
CREATE TABLE "Patient"."Patient" (
    "patient_id" TEXT NOT NULL,
    "national_id" TEXT NOT NULL,
    "blood_group" TEXT NOT NULL,
    "provider_id" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Patient_pkey" PRIMARY KEY ("patient_id")
);

-- CreateTable
CREATE TABLE "Patient"."Appointment" (
    "appointment_id" TEXT NOT NULL,
    "appointment_date" TIMESTAMP(3) NOT NULL,
    "start_date" TIMESTAMP(3) NOT NULL,
    "end_date" TIMESTAMP(3) NOT NULL,
    "type" TEXT NOT NULL,
    "provider_id" TEXT NOT NULL,
    "patient_id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Appointment_pkey" PRIMARY KEY ("appointment_id")
);

-- CreateTable
CREATE TABLE "Patient"."Prescription" (
    "prescription_id" TEXT NOT NULL,
    "medication" TEXT NOT NULL,
    "dosage" TEXT NOT NULL,
    "patient_id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Prescription_pkey" PRIMARY KEY ("prescription_id")
);

-- CreateTable
CREATE TABLE "Inventory"."Inventory" (
    "id" TEXT NOT NULL,
    "inventoryId" TEXT NOT NULL,
    "itemName" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "brand" TEXT NOT NULL,
    "dosageStrengthNumber" INTEGER NOT NULL,
    "dosageStrengthUnit" TEXT NOT NULL,
    "quantity" INTEGER NOT NULL,
    "price" INTEGER NOT NULL,
    "alert" BOOLEAN NOT NULL DEFAULT true,
    "alertQuantity" INTEGER,
    "provider_id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Inventory_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_id_key" ON "User"."User"("id");

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"."User"("email");

-- CreateIndex
CREATE UNIQUE INDEX "Provider_id_key" ON "Provider"."Provider"("id");

-- CreateIndex
CREATE UNIQUE INDEX "Provider_email_key" ON "Provider"."Provider"("email");

-- CreateIndex
CREATE UNIQUE INDEX "Staff_staff_id_key" ON "Provider"."Staff"("staff_id");

-- CreateIndex
CREATE UNIQUE INDEX "Staff_provider_id_key" ON "Provider"."Staff"("provider_id");

-- CreateIndex
CREATE UNIQUE INDEX "Staff_user_id_key" ON "Provider"."Staff"("user_id");

-- CreateIndex
CREATE UNIQUE INDEX "Attendance_attendance_id_key" ON "Provider"."Attendance"("attendance_id");

-- CreateIndex
CREATE UNIQUE INDEX "Leave_leave_id_key" ON "Provider"."Leave"("leave_id");

-- CreateIndex
CREATE UNIQUE INDEX "Patient_patient_id_key" ON "Patient"."Patient"("patient_id");

-- CreateIndex
CREATE UNIQUE INDEX "Patient_user_id_key" ON "Patient"."Patient"("user_id");

-- CreateIndex
CREATE UNIQUE INDEX "Appointment_appointment_id_key" ON "Patient"."Appointment"("appointment_id");

-- CreateIndex
CREATE UNIQUE INDEX "Prescription_prescription_id_key" ON "Patient"."Prescription"("prescription_id");

-- CreateIndex
CREATE UNIQUE INDEX "Inventory_id_key" ON "Inventory"."Inventory"("id");

-- CreateIndex
CREATE UNIQUE INDEX "Inventory_inventoryId_key" ON "Inventory"."Inventory"("inventoryId");

-- CreateIndex
CREATE UNIQUE INDEX "Inventory_provider_id_key" ON "Inventory"."Inventory"("provider_id");

-- AddForeignKey
ALTER TABLE "Provider"."Staff" ADD CONSTRAINT "Staff_provider_id_fkey" FOREIGN KEY ("provider_id") REFERENCES "Provider"."Provider"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Provider"."Staff" ADD CONSTRAINT "Staff_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "User"."User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Provider"."Attendance" ADD CONSTRAINT "Attendance_staff_id_fkey" FOREIGN KEY ("staff_id") REFERENCES "Provider"."Staff"("staff_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Provider"."Leave" ADD CONSTRAINT "Leave_staff_id_fkey" FOREIGN KEY ("staff_id") REFERENCES "Provider"."Staff"("staff_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Patient"."Patient" ADD CONSTRAINT "Patient_provider_id_fkey" FOREIGN KEY ("provider_id") REFERENCES "Provider"."Provider"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Patient"."Patient" ADD CONSTRAINT "Patient_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "User"."User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Patient"."Appointment" ADD CONSTRAINT "Appointment_provider_id_fkey" FOREIGN KEY ("provider_id") REFERENCES "Provider"."Provider"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Patient"."Appointment" ADD CONSTRAINT "Appointment_patient_id_fkey" FOREIGN KEY ("patient_id") REFERENCES "Patient"."Patient"("patient_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Patient"."Prescription" ADD CONSTRAINT "Prescription_patient_id_fkey" FOREIGN KEY ("patient_id") REFERENCES "Patient"."Patient"("patient_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Inventory"."Inventory" ADD CONSTRAINT "Inventory_provider_id_fkey" FOREIGN KEY ("provider_id") REFERENCES "Provider"."Provider"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
