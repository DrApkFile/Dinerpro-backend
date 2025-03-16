import { PrismaClient } from "@prisma/client";
import { NotFoundError } from "../../../exceptions";
import { IProcurements } from "../../../interfaces";

const prisma = new PrismaClient();

class ProcurementService {
  public async getAllProcurements(): Promise<IProcurements[]> {
    return await prisma.procurement.findMany();
  }

  public async getProcurementsByProviderId(provider_id: string): Promise<IProcurements[]> {
    return await prisma.procurement.findMany({ where: { provider_id } });
  }

  public async getProcurementById(id: string): Promise<IProcurements | null> {
    const procurement = await prisma.procurement.findUnique({ where: { id } });
    if (!procurement) throw new NotFoundError("Procurement not found");
    return procurement;
  }

  public async createProcurement(data: IProcurements): Promise<IProcurements> {
    return await prisma.procurement.create({
      data: {
        ...data,
        createdAt: new Date(),
      },
    });
  }

  public async updateProcurement(id: string, data: Partial<IProcurements>): Promise<IProcurements> {
    const procurement = await prisma.procurement.findUnique({ where: { id } });
    if (!procurement) throw new NotFoundError("Procurement not found");

    return await prisma.procurement.update({
      where: { id },
      data,
    });
  }

  public async deleteProcurement(id: string): Promise<void> {
    const procurement = await prisma.procurement.findUnique({ where: { id } });
    if (!procurement) throw new NotFoundError("Procurement not found");

    await prisma.procurement.delete({ where: { id } });
  }
}

export default ProcurementService;