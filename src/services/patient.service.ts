import { prisma } from "../database";
import { IPatient } from "../interfaces";

class PatientService {
  public async getAllPatients(
    skip: number,
    limit: number
  ): Promise<IPatient[]> {
    return await prisma.patient.findMany({
      skip,
      take: limit,
      include: {
        Appointments: true,
        Documents: true,
        Invoice: true,
        MedicalHistory: true,
        Notes: true,
        Prescriptions: true,
      },
    });
  }

  public async getPatients(
    skip: number,
    limit: number,
    filter: object
  ): Promise<IPatient[]> {
    return await prisma.patient.findMany({
      skip,
      take: limit,
      where: filter,
      include: {
        Appointments: true,
        Documents: true,
        Invoice: true,
        MedicalHistory: true,
        Notes: true,
        Prescriptions: true,
      },
    });
  }

  public async getPatient(filter: object): Promise<IPatient | null> {
    return await prisma.patient.findFirst({
      where: filter,
      include: {
        Appointments: true,
        Documents: true,
        Invoice: true,
        MedicalHistory: true,
        Notes: true,
        Prescriptions: true,
      },
    });
  }

  public async getPatientById(patient_id: string): Promise<IPatient | null> {
    return await prisma.patient.findUnique({
      where: { patient_id },
      include: {
        Appointments: true,
        Documents: true,
        Invoice: true,
        MedicalHistory: true,
        Notes: true,
        Prescriptions: true,
      },
    });
  }

  public async createPatient(data: IPatient): Promise<IPatient> {
    return await prisma.patient.create({
      data,
    });
  }

  public async updatePatient(
    provider_id: string,
    patient_id: string,
    data: Partial<IPatient>
  ): Promise<IPatient> {
    const patient = await prisma.patient.update({
      where: {
        provider_id,
        patient_id,
      },
      data: {
        ...data,
      },
    });
    return patient;
  }

  public async deletePatient(
    provider_id: string,
    patient_id: string
  ): Promise<IPatient | null> {
    return await prisma.patient.delete({
      where: {
        patient_id,
        provider_id,
      },
      include: {
        Appointments: true,
        Documents: true,
        Invoice: true,
        MedicalHistory: true,
        Notes: true,
        Prescriptions: true,
      },
    });
  }

  // public async deleteManyPatients(
  //   provider_id: string,
  //   filter: object
  // ): Promise<IPatient[]> {
  //   return await prisma.patient.deleteMany({
  //     where: {
  //       provider_id,
  //       ...filter,
  //     },
  //   });
  // }
}

export default PatientService;
