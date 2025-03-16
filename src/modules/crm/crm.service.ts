import { PrismaClient } from "@prisma/client";
import { ICustomer } from "../../interfaces";
import { NotFoundError } from "../../exceptions";

const prisma = new PrismaClient();

class CRMService {
  public async createCustomer(data: ICustomer): Promise<ICustomer> {
    return await prisma.customer.create({
      data: {
        ...data,
        createdAt: new Date(),
      },
    });
  }

  public async getAllCustomers(): Promise<ICustomer[]> {
    return await prisma.customer.findMany();
  }

  public async updateCustomer(id: string, data: Partial<ICustomer>): Promise<ICustomer> {
    const customer = await prisma.customer.findUnique({ where: { id } });
    if (!customer) throw new NotFoundError("Customer not found");

    return await prisma.customer.update({
      where: { id },
      data,
    });
  }

  public async deleteCustomer(id: string): Promise<void> {
    const customer = await prisma.customer.findUnique({ where: { id } });
    if (!customer) throw new NotFoundError("Customer not found");

    await prisma.customer.delete({ where: { id } });
  }
}

export default CRMService;