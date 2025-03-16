import * as Joi from "joi";

export const createPrescriptionSchema = Joi.object({
  date: Joi.string().required(),
  uploadName: Joi.string().required(),
  pharmacyName: Joi.string().required(),
  dispensedStatus: Joi.string().required(),
  quotedStatus: Joi.string().required(),
  amount: Joi.number().required(),
  accepted: Joi.boolean().required(),
});

export const updatePrescriptionSchema = Joi.object({
  date: Joi.string().optional(),
  uploadName: Joi.string().optional(),
  pharmacyName: Joi.string().optional(),
  dispensedStatus: Joi.string().optional(),
  quotedStatus: Joi.string().optional(),
  amount: Joi.number().optional(),
  accepted: Joi.boolean().optional(),
});