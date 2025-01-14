/*
  Warnings:

  - You are about to drop the column `source` on the `Documents` table. All the data in the column will be lost.
  - Added the required column `document_upload_url` to the `Documents` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Patient"."Documents" DROP COLUMN "source",
ADD COLUMN     "document_upload_url" TEXT NOT NULL;
