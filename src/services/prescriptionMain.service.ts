import { prisma } from "../database";

class PrescriptionMainService {
  public async createPrescription(data: any): Promise<any> {
    return await prisma.prescriptionMain.create({
      data: {
        ...data,
        drugDetails: JSON.stringify(data.drugDetails),
        instructions: JSON.stringify(data.instructions),
      },
    });
  }

  public async getPrescriptionsByProvider(providerId: string): Promise<any[]> {
    const prescriptions = await prisma.prescriptionMain.findMany({
      where: { providerId },
      include: {
        patient: true,
      },
    });

    return prescriptions.map(
      ({ drugDetails, instructions, patient, ...rest }: any) => ({
        ...rest,
        patient,
        drugDetails: JSON.parse(drugDetails || "[]"),
        instructions: JSON.parse(instructions || "{}"),
      })
    );
  }

  public async getPrescriptionById(id: string): Promise<any | null> {
    const prescription = await prisma.prescriptionMain.findUnique({
      where: { id },
      include: {
        patient: true,
      },
    });

    if (!prescription) return null;

    const { drugDetails, instructions, patient, ...rest }: any = prescription;

    return {
      ...rest,
      patient,
      drugDetails: JSON.parse(drugDetails || "[]"),
      instructions: JSON.parse(instructions || "{}"),
    };
  }

  public async updatePrescription(
    id: string,
    data: Partial<any>
  ): Promise<any> {
    const existingPrescription = await prisma.prescriptionMain.findUnique({
      where: { id },
    });

    if (!existingPrescription) {
      throw new Error("Prescription not found");
    }

    return await prisma.prescriptionMain.update({
      where: { id },
      data: {
        ...data,
        drugDetails: data.drugDetails
          ? JSON.stringify(data.drugDetails)
          : existingPrescription.drugDetails,
        instructions: data.instructions
          ? JSON.stringify(data.instructions)
          : existingPrescription.instructions,
      },
    });
  }

  public async deletePrescription(id: string): Promise<void> {
    await prisma.prescriptionMain.delete({ where: { id } });
  }
}

export default PrescriptionMainService;
