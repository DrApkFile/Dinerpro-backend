import { NextFunction, Response } from "express";
import { ProtectedRequest } from "../types";
import { ProviderService, StaffService, UserService } from "../services";
import { BadRequestError, ConflictError, NotFoundError } from "../exceptions";
// import { sendEmail } from "../utils";
import { assignRole } from "../middleware";
import { CLIENT_URL } from "../config";

class StaffController {
  private service: StaffService;
  private user: UserService;
  private provider: ProviderService;

  constructor() {
    this.service = new StaffService();
    this.user = new UserService();
    this.provider = new ProviderService();
  }

  getAll = async (
    req: ProtectedRequest,
    res: Response,
    next: NextFunction
  ): Promise<Response> => {
    try {
      const { limit, skip } = req.query;
      const limitValue = limit ? Number(limit) : 20;
      const offsetValue = skip ? Number(skip) : 0;

      const staff = await this.service.getAllStaffs(offsetValue, limitValue);
      return res.status(200).json({ status: "success", data: staff });
    } catch (err: any) {
      next(err);
    }
  };

  getMyStaffs = async (
    req: ProtectedRequest,
    res: Response,
    next: NextFunction
  ): Promise<Response> => {
    try {
      const provider = await this.provider.getProvider({
        user_id: req.user.id,
      });
      if (!provider) throw new BadRequestError(`Invalid id!`);

      const { limit, skip } = req.query;
      const offsetValue = skip ? Number(skip) : 0;
      const limitValue = limit ? Number(limit) : 20;

      const staffs = await this.service.getStaffs(offsetValue, limitValue, {
        provider_id: provider.id,
      });
      return res.status(200).json({ status: "success", data: staffs });
    } catch (err: any) {
      next(err);
    }
  };

  getStaffById = async (
    req: ProtectedRequest,
    res: Response,
    next: NextFunction
  ): Promise<Response> => {
    try {
      const staff_id = req.params.staff_id;
      if (!staff_id) throw new BadRequestError(`No staff id provided`);

      const staff = await this.service.getStaffById(staff_id);
      return res.status(200).json({ status: "success", data: staff });
    } catch (err: any) {
      next(err);
    }
  };

  inviteStaff = async (
    req: ProtectedRequest,
    res: Response,
    next: NextFunction
  ): Promise<Response> => {
    try {
      const { email } = req.body;
      if (!email)
        throw new BadRequestError(`Email and provider id are required!`);

      const provider = await this.provider.getProvider({
        user_id: req.user.id,
      });
      if (!provider) throw new NotFoundError(`Provider not found!`);

      const user = await this.user.getUser({ email: email });

      const existingInvite = await this.service.getInvite({ email });
      if (existingInvite)
        throw new ConflictError(`Invite has already been sent to this user!`);

      const invite = await this.service.createInvite({
        email,
        provider_id: provider.id,
        is_user: user ? true : false,
      });

      let placeholders = {
        "{{ provider_name }}": provider.provider_name,
        "{{ invite_link }}": `${CLIENT_URL}/user/acceptInvite/${invite.id}`,
        "{{ user_name }}": ``,
      };
      if (user) {
        placeholders = {
          ...placeholders,
          "{{ user_name }}": `, ${user.first_name} ${user.last_name}`,
        };
      }

      // await sendEmail(
      //   email,
      //   "inviteStaff",
      //   `Invitation to join ${provider.provider_name}`,
      //   placeholders,
      //   "Staff Invite"
      // );

      return res
        .status(200)
        .json({ status: "success", message: "Invite sent successfully!" });
    } catch (err: any) {
      next(err);
    }
  };

  acceptInvite = async (
    req: ProtectedRequest,
    res: Response,
    next: NextFunction
  ): Promise<Response> => {
    try {
      const staffInvite = await this.service.getInvite({
        id: req.params.invite_id,
      });
      if (!staffInvite || staffInvite.status != "pending")
        throw new BadRequestError(`Invite expired!`);

      if (req.params.status !== "accept" && req.params.status !== "reject")
        throw new NotFoundError(`Route not found!`);

      await this.service.updateInvite(staffInvite.id, {
        status: req.params.status,
        respondedAt: new Date(),
      });

      let staff = null;
      if (req.params.status === "accept") {
        const newStaff = await this.user.getUser({
          email: staffInvite.email,
        });

        staff = await this.service.createStaff({
          user_id: newStaff.id,
          provider_id: staffInvite.provider_id,
          start_date: new Date(),
        });

        assignRole(newStaff.id, "staff");
      }

      return res.status(201).json({ status: "success", data: staff });
    } catch (err: any) {
      next(err);
    }
  };

  addStaff = async (
    req: ProtectedRequest,
    res: Response,
    next: NextFunction
  ): Promise<Response> => {
    try {
      const { email, start_date } = req.body;
      const user = await this.user.getUser({ email });
      if (!user) throw new NotFoundError(`User not found!`);

      // const existingStaff = await this.service.getStaff({ user_id: user.id });
      // if (existingStaff)
      //   throw new ConflictError(`This user is already a staff!`);

      const provider = await this.provider.getProvider({
        user_id: req.user.id,
      });

      const staff = await this.service.createStaff({
        user_id: user.id,
        provider_id: provider.id,
        start_date,
      });
      assignRole(user.id, "staff");

      return res.status(201).json({ status: "success", data: staff });
    } catch (err: any) {
      next(err);
    }
  };

  updateStaff = async (
    req: ProtectedRequest,
    res: Response,
    next: NextFunction
  ): Promise<Response> => {
    try {
      const staff_id = req.params.staff_id;
      if (!staff_id) throw new BadRequestError(`No staff id provided`);

      const { engagement_end } = req.body;
      const staff = await this.service.updateStaff(staff_id, {
        engagement_end,
        updatedAt: new Date(),
      });

      return res.status(200).json({ status: "success", data: staff });
    } catch (err: any) {
      next(err);
    }
  };

  deleteStaff = async (
    req: ProtectedRequest,
    res: Response,
    next: NextFunction
  ): Promise<Response> => {
    try {
      const staff_id = req.params.staff_id;
      if (!staff_id) throw new BadRequestError(`No staff id provided`);

      const staff = await this.service.deleteStaff(staff_id);
      return res.status(200).json({ status: "success", data: staff });
    } catch (err: any) {
      next(err);
    }
  };
}

export default StaffController;
