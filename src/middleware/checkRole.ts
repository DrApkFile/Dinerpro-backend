import { Response, NextFunction, RequestHandler } from "express";
import { ProtectedRequest } from "../types";
// import { ForbiddenError } from "../exceptions";

/**
 * Middleware to check if the user has one of the required roles
 * @param roles Array of roles that are allowed to access the route
 */
export default function (): RequestHandler {
  return (req: ProtectedRequest, res: Response, next: NextFunction) => {
    try {
      // if (!req.user || !req.user.roles) {
      //   throw new ForbiddenError(`No roles found for the user!`);
      // }
      if (!req.user) {
        // throw new ForbiddenError(`No user found!`);
      }

      // const hasRole = req.user.roles.some((role) => roles.includes(role.name));

      // if (!hasRole) {
      //   throw new ForbiddenError(
      //     `User does not have permission to access this resource!`
      //   );
      // }

      next();
    } catch (err: any) {
      next(err);
    }
  };
}
