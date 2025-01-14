-- CreateTable
CREATE TABLE "Provider"."ProviderUsers" (
    "id" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "provider_id" TEXT NOT NULL,

    CONSTRAINT "ProviderUsers_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "ProviderUsers_id_key" ON "Provider"."ProviderUsers"("id");

-- CreateIndex
CREATE UNIQUE INDEX "ProviderUsers_user_id_provider_id_key" ON "Provider"."ProviderUsers"("user_id", "provider_id");

-- AddForeignKey
ALTER TABLE "Provider"."ProviderUsers" ADD CONSTRAINT "ProviderUsers_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "User"."User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Provider"."ProviderUsers" ADD CONSTRAINT "ProviderUsers_provider_id_fkey" FOREIGN KEY ("provider_id") REFERENCES "Provider"."Provider"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
