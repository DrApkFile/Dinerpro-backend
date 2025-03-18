-- AlterTable
ALTER TABLE "User"."User" ADD COLUMN     "type" TEXT,
ALTER COLUMN "date_of_birth" DROP NOT NULL,
ALTER COLUMN "gender" DROP NOT NULL;
