import { IPrescriptions } from "src/interfaces";
import { prisma } from "../../../database";

class PrescriptionService {
  public async getAllPrescriptions(
    skip: number,
    limit: number,
    filter?: object
  ): Promise<IPrescriptions[] | null> {
    const data = await prisma.prescription.findMany({
      skip,
      take: limit,
      where: filter,
    });
    return data;
  }

  public async getPrescriptionById(
    prescription_id: string
  ): Promise<IPrescriptions | null> {
    const data = await prisma.prescription.findUnique({
      where: {
        prescription_id,
      },
    });
    return data;
  }

  public async addPrescription(data: IPrescriptions): Promise<IPrescriptions> {
    return await prisma.prescription.create({
      data,
    });
  }

  public async updatePrescription(
    prescription_id: string,
    data: object
  ): Promise<IPrescriptions> {
    return await prisma.prescription.update({
      where: { prescription_id },
      data,
    });
  }
}

export default PrescriptionService;
