import { prisma } from "../database";
import { IPartner } from "../interfaces";
import { BadRequestError } from "../exceptions";

class PartnerService {
  public async getAllPartners(
    skip: number,
    limit: number
  ): Promise<IPartner[]> {
    return await prisma.partner.findMany({
      skip,
      take: limit,
    });
  }

  public async getPartnerById(partner_id: string): Promise<IPartner | null> {
    try {
      return await prisma.partner.findUnique({
        where: { id: partner_id },
      });
    } catch (error) {
      throw new BadRequestError(`Error fetching partner: ${error.message}`);
    }
  }

  public async getMyPartners(
    providerId: string,
    skip: number,
    limit: number
  ): Promise<IPartner[]> {
    try {
      return await prisma.partner.findMany({
        where: { providerId: providerId },
        skip,
        take: limit,
      });
    } catch (error) {
      throw new BadRequestError(`Error fetching partners: ${error.message}`);
    }
  }

  public async createPartner(data: IPartner): Promise<IPartner> {
    return await prisma.partner.create({
      data,
    });
  }

  public async updatePartner(
    partner_id: string,
    data: object
  ): Promise<IPartner> {
    try {
      const partnerExists = await prisma.partner.findUnique({
        where: { id: partner_id },
      });

      if (!partnerExists) {
        throw new BadRequestError("Partner not found.");
      }

      return await prisma.partner.update({
        where: { id: partner_id },
        data,
      });
    } catch (error) {
      if (error instanceof BadRequestError) {
        throw error;
      }

      throw new BadRequestError(`Error updating partner: ${error.message}`);
    }
  }

  public async deletePartner(partner_id: string): Promise<IPartner | null> {
    try {
      const partnerExists = await prisma.partner.findUnique({
        where: { id: partner_id },
      });

      if (!partnerExists) {
        throw new BadRequestError("Partner not found.");
      }

      return await prisma.partner.delete({
        where: { id: partner_id },
      });
    } catch (error) {
      if (error instanceof BadRequestError) {
        throw error;
      }

      throw new BadRequestError(`Error deleting partner: ${error.message}`);
    }
  }
}

export default PartnerService;
