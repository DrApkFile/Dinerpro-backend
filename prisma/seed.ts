import { PrismaClient } from "@prisma/client";
import * as argon2 from "argon2";

const prisma = new PrismaClient();

async function main() {
  // Seed roles
  const roles = [
    { name: "admin" },
    { name: "staff" },
    { name: "patient" },
    { name: "provider" },
    { name: "user" },
  ];

  for (const role of roles) {
    await prisma.role.upsert({
      where: { name: role.name },
      update: {},
      create: role,
    });
  }

  // Fetch the admin role AFTER seeding to ensure it exists
  const adminRole = await prisma.role.findUnique({ where: { name: "admin" } });

  if (!adminRole) {
    console.error("Admin role not found. Seeding failed.");
    process.exit(1);
  }

  // Create superadmin user
  const superadminPassword = await argon2.hash("superadminpassword");

  await prisma.user.upsert({
    where: { email: "superadmin@example.com" },
    update: {},
    create: {
      first_name: "Super",
      last_name: "Admin",
      email: "superadmin@example.com",
      password: superadminPassword,
      date_of_birth: new Date("1970-01-01"),
      gender: "male",
      roles: {
        connect: { id: adminRole.id },
      },
    },
  });

  console.log("Seeding completed successfully.");
}

main()
  .catch((e) => {
    console.error("Error seeding database:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
