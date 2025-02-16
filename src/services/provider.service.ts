import { IAppointment, IProvider } from "../interfaces";
import { prisma } from "../database";

class ProviderService {
  public async getAllProviders(
    skip: number,
    limit: number
  ): Promise<IProvider[]> {
    return await prisma.provider.findMany({
      skip,
      take: limit,
    });
  }

  public async getProviderById(id: string): Promise<IProvider> {
    const provider = await prisma.provider.findUnique({
      where: {
        id,
      },
      include: {
        Inventory: true,
        Procurement: true,
        Staffs: true,
        StaffInvitations: true,
        providerUsers: true,
      },
    });
    return provider;
  }

  public async getProvider(filter: object): Promise<IProvider | null> {
    try {
      const provider = await prisma.provider.findFirst({
        where: filter,
        include: {
          Inventory: true,
          Procurement: true,
          Staffs: true,
          StaffInvitations: true,
          providerUsers: true,
        },
      });

      return provider;
    } catch (error) {
      throw new Error(`Failed to fetch provider: ${error.message}`);
    }
  }

  public async getAppointmentsByPatientId(patientId: any): Promise<any[]> {
    try {
      const appointments = await prisma.appointment.findMany({
        where: {
          patient_id: patientId,
        },
        include: {
          provider: true,
          patient: true,
        },
      });

      return appointments.map(({ responsible_departments, ...rest }: any) => ({
        ...rest,
        responsible_departments: JSON.parse(responsible_departments || "[]"),
      }));
    } catch (error) {
      throw new Error(
        `Failed to fetch appointments for the patient: ${error.message}`
      );
    }
  }

  public async getAppointmentByPatientAndId(
    patientId: string,
    appointmentId: string
  ): Promise<any | null> {
    try {
      const appointment: any = await prisma.appointment.findFirst({
        where: {
          id: appointmentId,
          patient_id: patientId,
        },
        include: {
          provider: true,
          patient: true,
        },
      });

      if (appointment) {
        return {
          ...appointment,
          responsible_departments: JSON.parse(
            appointment.responsible_departments || "[]"
          ),
        };
      }

      return null;
    } catch (error) {
      throw new Error(`Failed to fetch the appointment: ${error.message}`);
    }
  }

  public async createProvider(data: IProvider): Promise<IProvider> {
    return await prisma.provider.create({
      data: {
        ...data,
        Inventory: {},
        Procurement: {},
        Staffs: {},
        StaffInvitations: {},
        providerUsers: {},
      },
    });
  }

  public async updateProvider(id: string, data: object): Promise<IProvider> {
    try {
      const existingProvider = await prisma.provider.findUnique({
        where: { id },
      });

      if (!existingProvider) {
        throw new Error(`Provider with ID ${id} not found`);
      }

      const updatedProvider = await prisma.provider.update({
        where: { id },
        data,
      });

      return updatedProvider;
    } catch (error) {
      throw new Error(`Failed to update provider: ${error.message}`);
    }
  }
}

export default ProviderService;
