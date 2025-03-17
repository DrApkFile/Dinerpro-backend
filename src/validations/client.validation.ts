import * as Joi from "joi";

export const createClientSchema = Joi.object({
  clientId: Joi.string().required(),
  name: Joi.string().required(),
  loyaltyLevel: Joi.string().valid("Gold", "Silver", "Platinum").required(),
  purchaseCount: Joi.number().integer().min(0).required(),
  lifetimeValue: Joi.string().required(),
  status: Joi.string().valid("Active", "Inactive").required(),
});

export const updateClientSchema = Joi.object({
  clientId: Joi.string().optional(),
  name: Joi.string().optional(),
  loyaltyLevel: Joi.string().valid("Gold", "Silver", "Platinum").optional(),
  purchaseCount: Joi.number().integer().min(0).optional(),
  lifetimeValue: Joi.string().optional(),
  status: Joi.string().valid("Active", "Inactive").optional(),
});