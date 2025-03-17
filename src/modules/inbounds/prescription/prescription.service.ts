import { PrismaClient } from "@prisma/client";
import { NotFoundError } from "../../../exceptions";
import { IPrescription } from "../../../interfaces";

const prisma = new PrismaClient();

class PrescriptionService {
  public async getAllPrescriptions(skip: number, limit: number, filter: any): Promise<IPrescription[]> {
    const prescriptions = await prisma.prescription.findMany({
      skip,
      take: limit,
      where: filter,
      include: { Patient: true }
    });

    return prescriptions.map(prescription => ({
      ...prescription,
      Patient: prescription.Patient.patient_fullname, // Assuming Patient has a 'patient_fullname' field
    }));
  }

  public async getPrescriptionById(id: string): Promise<IPrescription | null> {
    const prescription = await prisma.prescription.findUnique({
      where: { id },
    });
    if (!prescription) return null;
    const patient = await prisma.patient.findUnique({ where: { patient_id: prescription.patient_id } });
    return {
      ...prescription,
      Patient: patient?.patient_fullname || '', // Assuming Patient has a 'patient_fullname' field
    };
  }

  public async createPrescription(data: IPrescription): Promise<IPrescription> {
    const patient = await prisma.patient.findUnique({ where: { patient_id: data.Patient } });
    const createdPrescription = await prisma.prescription.create({
      data: {
        ...data,
        createdAt: new Date(),
        Patient: {
          connect: { patient_id: data.Patient }
        }
      },
    });

    return {
      ...createdPrescription,
      Patient: patient?.patient_fullname || '', // Assuming Patient has a 'patient_fullname' field
    };
  }

  public async updatePrescription(id: string, data: Partial<IPrescription>): Promise<IPrescription> {
    const prescription = await prisma.prescription.findUnique({ where: { id } });
    if (!prescription) throw new NotFoundError("Prescription not found");

    const updatedPrescription = await prisma.prescription.update({
      where: { id },
      data: {
        ...data,
        Patient: {
          connect: { patient_id: data.Patient }
        }
      },
    });
    const patient = await prisma.patient.findUnique({ where: { patient_id: updatedPrescription.patient_id } });
    return {
      ...updatedPrescription,
      Patient: patient?.patient_fullname || '', // Assuming Patient has a 'patient_fullname' field
    };
  }

  public async deletePrescription(id: string): Promise<void> {
    const prescription = await prisma.prescription.findUnique({ where: { id } });
    if (!prescription) throw new NotFoundError("Prescription not found");

    await prisma.prescription.delete({ where: { id: id } });
  }
}

export default PrescriptionService;