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
        Documents: true,
        Invoice: true,
        MedicalHistory: true,
        Notes: true,
        Prescriptions: true,
      },
    });
  }

  public async createPatient(data: any): Promise<any> {
    const createdPatient = await prisma.patient.create({
      data: {
        provider_id: data.provider_id,
        patient_fullname: data.patient_fullname,
        patient_contact: data.patient_contact,
        gender: data.gender,
        age: data.age,
        pulse: data.pulse,
        weight: data.weight,
        height: data.height,
        systolic: data.systolic,
        diastolic: data.diastolic,
        temperature: data.temperature,
        sugar_level: data.sugar_level,
        insurance_provider: data.insurance_provider,
        insurance_number: data.insurance_number,
        blood_group: data.blood_group,
      },
    });

    if (data.emergencyContact) {
      await prisma.emergencyContact.create({
        data: {
          ...data.emergencyContact,
          patientId: createdPatient.patient_id,
        },
      });
    }

    if (data.spouseDetails) {
      await prisma.spouseDetails.create({
        data: {
          ...data.spouseDetails,
          patientId: createdPatient.patient_id,
        },
      });
    }

    if (data.medicalHistory?.length) {
      await prisma.medicalHistory.createMany({
        data: data.medicalHistory.map((history: any) => ({
          ...history,
          patientId: createdPatient.patient_id,
        })),
      });
    }

    return await prisma.patient.findUnique({
      where: { patient_id: createdPatient.patient_id },
      include: {
        emergencyContact: true,
        spouseDetails: true,
      },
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
