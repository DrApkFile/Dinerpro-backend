import { PrismaClient } from "@prisma/client";
import { IClients } from "../../../interfaces";
import { NotFoundError } from "../../../exceptions";

const prisma = new PrismaClient();

class ClientService {
  public async getAllClients(): Promise<IClients[]> {
    return await prisma.client.findMany() as IClients[];
  }

  public async getClientById(id: string): Promise<IClients | null> {
    const client = await prisma.client.findUnique({ where: { id } });
    if (!client) throw new NotFoundError("Client not found");
    return {
      ...client,
      loyaltyLevel: client.loyaltyLevel as "Gold" | "Silver" | "Platinum",
      status: client.status as "Active" | "Inactive",
    };
  }

  public async createClient(data: IClients): Promise<IClients> {
    return await prisma.client.create({
      data: {
        ...data,
        loyaltyLevel: data.loyaltyLevel as "Gold" | "Silver" | "Platinum",
        status: data.status as "Active" | "Inactive",
        createdAt: new Date(),
      },
    }) as IClients;
  }

  public async updateClient(id: string, data: Partial<IClients>): Promise<IClients> {
    const client = await prisma.client.findUnique({ where: { id } });
    if (!client) throw new NotFoundError("Client not found");

    return await prisma.client.update({
      where: { id },
      data: {
        ...data,
        loyaltyLevel: data.loyaltyLevel as "Gold" | "Silver" | "Platinum",
        status: data.status as "Active" | "Inactive",
      },
    }) as IClients;
  }

  public async deleteClient(id: string): Promise<void> {
    const client = await prisma.client.findUnique({ where: { id } });
    if (!client) throw new NotFoundError("Client not found");

    await prisma.client.delete({ where: { id } });
  }
}

export default ClientService;