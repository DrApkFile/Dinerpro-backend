import { IAppointment } from "../../../interfaces";
import { prisma } from "../../../database";
import { NotFoundError } from "../../../exceptions";

class AppointmentService {
  public async getAllAppointments(
    skip: number,
    limit: number
  ): Promise<IAppointment[]> {
    return await prisma.appointment.findMany({
      skip,
      take: limit,
    });
  }

  public async getAppointments(
    filter: object,
    skip: number,
    limit: number
  ): Promise<IAppointment[]> {
    return await prisma.appointment.findMany({
      skip,
      take: limit,
      where: filter,
    });
  }

  public async getAppointment(
    filter: Partial<IAppointment>
  ): Promise<IAppointment | null> {
    return await prisma.appointment.findFirst({
      where: filter,
    });
  }

  public async createAppointment(data: IAppointment): Promise<IAppointment> {
    return await prisma.appointment.create({
      data,
    });
  }

  public async updateAppointment(
    patient_id: string,
    appointment_id: string,
    data: object
  ): Promise<IAppointment> {
    const appointment = await prisma.appointment.findUnique({
      where: { appointment_id },
    });

    if (!appointment) {
      throw new NotFoundError(`Appointment not found!`);
    }

    return await prisma.appointment.update({
      where: { patient_id, appointment_id },
      data: {
        ...data,
      },
    });
  }
}

export default AppointmentService;
