import { NextFunction, Request, Response } from "express";
import { BadRequestError, NotFoundError } from "../exceptions";
import PartnerService from "../services/partner.service";
import { ProtectedRequest } from "../types";
import { ProviderService } from "../services";

class PartnerController {
  service: PartnerService;
  private provider: ProviderService;

  constructor() {
    this.service = new PartnerService();
    this.provider = new ProviderService();
  }

  getAllPartners = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<Response> => {
    try {
      const { limit, skip } = req.query;
      const limitValue = limit ? Number(limit) : 20;
      const offsetValue = skip ? Number(skip) : 0;

      const partners = await this.service.getAllPartners(
        offsetValue,
        limitValue
      );
      return res.status(200).json({ status: "success", data: partners });
    } catch (err: any) {
      next(err);
    }
  };
  getMyPartners = async (
    req: ProtectedRequest,
    res: Response,
    next: NextFunction
  ): Promise<Response> => {
    try {
      const user = req.user.id;
      const provider = await this.provider.getProvider({
        user_id: user,
      });
      if (!provider) throw new NotFoundError(`Provider not found!`);

      const { limit, skip } = req.query;
      const limitValue = limit ? Number(limit) : 20;
      const offsetValue = skip ? Number(skip) : 0;

      const partners = await this.service.getMyPartners(
        provider.id,
        offsetValue,
        limitValue
      );
      return res.status(200).json({ status: "success", data: partners });
    } catch (err: any) {
      next(err);
    }
  };

  getPartnerById = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<Response> => {
    try {
      const { partner_id } = req.params;
      if (!partner_id) throw new BadRequestError(`No partner ID provided`);

      const partner = await this.service.getPartnerById(partner_id);
      return res.status(200).json({ status: "success", data: partner });
    } catch (err: any) {
      next(err);
    }
  };

  createPartner = async (
    req: ProtectedRequest,
    res: Response,
    next: NextFunction
  ): Promise<Response> => {
    try {
      const provider = await this.provider.getProvider({
        user_id: req.user.id,
      });
      if (!provider) throw new BadRequestError("Invalid provider ID.");

      const {
        partnerName,
        partnerId,
        partnerType,
        partnerPhoneNumber,
        partnerEmail,
        contactPersonName,
        contactPersonNumber,
        contactPersonEmail,
        note,
      } = req.body;

      if (
        !partnerName ||
        !partnerId ||
        !partnerType ||
        !partnerPhoneNumber ||
        !partnerEmail ||
        !contactPersonName ||
        !contactPersonNumber ||
        !contactPersonEmail
      ) {
        throw new BadRequestError("Missing required partner fields.");
      }

      const partner = await this.service.createPartner({
        providerId: provider.id,
        partnerName,
        partnerId,
        partnerType,
        partnerPhoneNumber,
        partnerEmail,
        contactPersonName,
        contactPersonNumber,
        contactPersonEmail,
        status: "active",
        note,
      });

      return res.status(201).json({ status: "success", data: partner });
    } catch (err: any) {
      next(err);
    }
  };

  updatePartner = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<Response> => {
    try {
      const { partner_id } = req.params;
      const { status } = req.body;
      if (!partner_id) throw new BadRequestError(`No partner ID provided`);

      if (status && !["active", "inactive"].includes(status)) {
        throw new BadRequestError(
          "Invalid status value. It must be 'active' or 'inactive'."
        );
      }

      const updatedPartner = await this.service.updatePartner(
        partner_id,
        req.body
      );
      return res.status(200).json({ status: "success", data: updatedPartner });
    } catch (err: any) {
      next(err);
    }
  };

  deletePartner = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<Response> => {
    try {
      const { partner_id } = req.params;
      if (!partner_id) throw new BadRequestError(`No partner ID provided`);

      await this.service.deletePartner(partner_id);
      return res
        .status(200)
        .json({ status: "success", message: "Partner deleted successfully" });
    } catch (err: any) {
      next(err);
    }
  };
}

export default PartnerController;
