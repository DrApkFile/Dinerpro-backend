import { prisma } from "../database";

class AppointmentService {
  public async getAllAppointments(skip: number, limit: number): Promise<any[]> {
    return await prisma.appointment.findMany({
      skip,
      take: limit,
      include: {
        patient: true,
      },
    });
  }

  public async getAppointmentById(id: string): Promise<any | null> {
    const appointment: any = await prisma.appointment.findUnique({
      where: { id },
      include: {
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
  }

  public async createAppointment(data: any): Promise<any> {
    return await prisma.appointment.create({
      data: {
        ...data,
        responsible_departments: JSON.stringify(data.responsible_departments),
      },
    });
  }

  public async updateAppointment(id: string, data: Partial<any>): Promise<any> {
    const existingAppointment = await prisma.appointment.findUnique({
      where: { id },
    });

    if (!existingAppointment) {
      throw new Error("Appointment not found");
    }

    return await prisma.appointment.update({
      where: { id },
      data: {
        ...data,
        responsible_departments: data.responsible_departments
          ? JSON.stringify(data.responsible_departments)
          : existingAppointment.responsible_departments,
      },
    });
  }

  public async deleteAppointment(id: string): Promise<void> {
    const appointment = await prisma.appointment.findUnique({
      where: { id },
    });

    if (!appointment) {
      throw new Error("Appointment not found");
    }

    await prisma.appointment.delete({
      where: { id },
    });
  }

  public async getAppointmentsByProviderId(providerId: string): Promise<any[]> {
    const appointments = await prisma.appointment.findMany({
      where: { provider_id: providerId },
      include: {
        patient: true,
      },
    });

    return appointments.map(({ responsible_departments, ...rest }: any) => ({
      ...rest,
      responsible_departments: JSON.parse(responsible_departments || "[]"),
    }));
  }
}

export default AppointmentService;
