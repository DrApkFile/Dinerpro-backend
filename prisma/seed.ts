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

  // Create superadmin user
  const superadminPassword = await argon2.hash("superadminpassword");
  const adminRole = await prisma.role.findUnique({ where: { name: "admin" } });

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
        connect: { id: adminRole?.id },
      },
    },
  });
}

main()
  .then(() => {
    console.log("Seeding completed.");
  })
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
