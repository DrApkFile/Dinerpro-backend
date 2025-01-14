import { IProcurements } from "../../../interfaces/manager.interface";
import { prisma } from "../../../database";
import { NotFoundError } from "../../../exceptions";

class ProcurementService {
  public async getAllProcurements(
    skip: number,
    limit: number
  ): Promise<IProcurements[]> {
    return await prisma.procurement.findMany({
      skip,
      take: limit,
    });
  }

  public async getProcurementById(
    provider_id: string,
    id: string
  ): Promise<IProcurements | null> {
    const procurement = await prisma.procurement.findUnique({
      where: {
        id,
        provider_id,
      },
    });
    if (!procurement) throw new NotFoundError(`Procurement not found!`);
    return procurement;
  }

  public async getProcurements(
    skip: number,
    limit: number,
    filter: object
  ): Promise<IProcurements[]> {
    return await prisma.procurement.findMany({
      skip,
      take: limit,
      where: filter,
    });
  }

  public async getProcurement(filter: object): Promise<IProcurements | null> {
    return await prisma.procurement.findFirst({
      where: filter,
    });
  }

  public async createProcurement(data: IProcurements): Promise<IProcurements> {
    return await prisma.procurement.create({
      data,
    });
  }

  public async updateProcurement(
    provider_id: string,
    id: string,
    data: object
  ): Promise<IProcurements> {
    return await prisma.procurement.update({
      where: {
        provider_id,
        id,
      },
      data,
    });
  }
}

export default ProcurementService;
