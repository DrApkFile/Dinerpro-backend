import { prisma } from "../database";
import { IStaff, IStaffInvite } from "../interfaces";

class StaffService {
  public async getAllStaffs(skip: number, limit: number): Promise<IStaff[]> {
    return await prisma.staff.findMany({ skip, take: limit });
  }

  public async getStaffById(staff_id: string): Promise<IStaff | null> {
    return await prisma.staff.findUnique({
      where: { staff_id: staff_id },
    });
  }

  public async getStaff(filter: object): Promise<IStaff | null> {
    return await prisma.staff.findFirst({ where: filter });
  }

  public async getStaffs(
    skip: number,
    limit: number,
    filter: object
  ): Promise<IStaff[]> {
    return await prisma.staff.findMany({ skip, take: limit, where: filter });
  }

  public async createStaff(data: IStaff): Promise<IStaff> {
    return await prisma.staff.create({ data });
  }

  public async updateStaff(staff_id: string, data: object): Promise<IStaff> {
    return await prisma.staff.update({
      where: { staff_id: staff_id },
      data: {
        ...data,
      },
    });
  }

  public async deleteStaff(staff_id: string): Promise<IStaff> {
    const staff = await prisma.staff.findUnique({
      where: { staff_id: staff_id },
    });

    if (!staff) {
      throw new Error("The specified staff member does not exist.");
    }

    return await prisma.staff.delete({
      where: { staff_id: staff_id },
    });
  }

  public async getInvites(
    skip: number,
    limit: number
  ): Promise<IStaffInvite[]> {
    return await prisma.staffInvitation.findMany({ skip, take: limit });
  }

  public async getInvite(filter: object): Promise<IStaffInvite | null> {
    return await prisma.staffInvitation.findFirst({ where: filter });
  }

  public async getInviteById(invite_id: string): Promise<IStaffInvite | null> {
    return await prisma.staffInvitation.findUnique({
      where: { id: invite_id },
    });
  }

  public async createInvite(data: IStaffInvite): Promise<IStaffInvite> {
    return await prisma.staffInvitation.create({ data });
  }

  public async updateInvite(
    invite_id: string,
    data: object
  ): Promise<IStaffInvite> {
    return await prisma.staffInvitation.update({
      where: { id: invite_id },
      data: {
        ...data,
      },
    });
  }
}

export default StaffService;
