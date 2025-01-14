import { NextFunction, Request, Response } from "express";
import { UserService } from "../services";
import { BadRequestError, UnauthorizedError } from "../exceptions";
import { ProtectedRequest } from "../types";

class UserController {
  service: UserService;

  constructor() {
    this.service = new UserService();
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

      const users = await this.service.getAllUsers(offsetValue, limitValue);
      return res.status(200).json({ status: "success", data: users });
    } catch (err: any) {
      next(err);
    }
  };

  getMe = async (
    req: ProtectedRequest,
    res: Response,
    next: NextFunction
  ): Promise<Response> => {
    try {
      const user_id = req.user.id;
      if (!user_id)
        throw new UnauthorizedError(`Please log in as user to continue!`);

      const user = await this.service.getUserById(user_id);
      return res.status(200).json({ status: "success", data: user });
    } catch (err: any) {
      next(err);
    }
  };

  getUserById = async (
    req: ProtectedRequest,
    res: Response,
    next: NextFunction
  ): Promise<Response> => {
    try {
      const id = req.params.id;
      if (!id) throw new BadRequestError(`No id provided`);

      const user = await this.service.getUserById(id);
      return res.status(200).json({ status: "success", data: user });
    } catch (err: any) {
      next(err);
    }
  };

  getUser = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<Response> => {
    try {
      const { email } = req.params;
      if (!email) throw new BadRequestError(`No email address provided!`);

      const user = await this.service.getUser({ email });
      return res.status(200).json({ status: "success", data: user });
    } catch (err: any) {
      next(err);
    }
  };

  updateUser = async (
    req: ProtectedRequest,
    res: Response,
    next: NextFunction
  ): Promise<Response> => {
    try {
      const user_id = req.user.id;
      if (!user_id) throw new UnauthorizedError(`Please log in to continue!`);

      const { first_name, last_name, email, address } = req.body;
      const data = await this.service.updateUser(user_id, {
        first_name,
        last_name,
        email,
        address,
        updatedAt: new Date(),
      });

      return res.status(200).json({ status: "success", data });
    } catch (err: any) {
      next(err);
    }
  };
}

export default UserController;
