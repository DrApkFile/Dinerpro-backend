import { NotFoundError } from "../exceptions";
import { prisma } from "../database";

export const assignRole = async (userId: string, roleName: string) => {
  const role = await prisma.role.findUnique({ where: { name: roleName } });
  if (!role) throw new NotFoundError(`Role ${roleName} does not exist`);

  await prisma.user.update({
    where: { id: userId },
    data: { roles: { connect: [{ name: roleName }] } },
  });
};
