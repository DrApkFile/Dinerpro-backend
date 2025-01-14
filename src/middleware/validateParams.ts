import { Request, Response, NextFunction } from "express";
import Joi from "joi";
import { BadRequestError } from "../exceptions";

const validateParams = (schema: Joi.ObjectSchema) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const { error } = schema.validate(req.params);
    if (error) {
      next(new BadRequestError(`Invalid parameters: ${error.message}`));
    } else {
      next();
    }
  };
};

export default validateParams;
