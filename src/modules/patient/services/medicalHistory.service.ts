import { prisma } from "../../../database";
import { IMedicalHistory } from "../../../interfaces";

class MedicalHistoryService {
  public async getAllMedicalHistory(
    patient_id: string,
    skip: number,
    limit: number
  ): Promise<IMedicalHistory[]> {
    return await prisma.medicalHistory.findMany({
      skip,
      take: limit,
      where: { patient_id },
    });
  }

  public async getMedicalHistory(
    patient_id: string
  ): Promise<IMedicalHistory | null> {
    return await prisma.medicalHistory.findFirst({
      where: { patient_id },
    });
  }

  public async createMedicalHistory(
    data: IMedicalHistory
  ): Promise<IMedicalHistory> {
    return await prisma.medicalHistory.create({
      data,
    });
  }

  public async updateMedicalHistory(
    patient_id: string,
    medical_history_id: string,
    data: object
  ): Promise<IMedicalHistory> {
    return await prisma.medicalHistory.update({
      where: { patient_id, medical_history_id },
      data: {
        ...data,
      },
    });
  }
}

export default MedicalHistoryService;
