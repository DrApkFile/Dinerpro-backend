import Joi from "joi";

export const createProductSchema = Joi.object({
  itemName: Joi.string().required(),
  category: Joi.string().required(),
  brand: Joi.string().required(),
  dosageStrengthNumber: Joi.number().required(),
  dosageStrengthUnit: Joi.string().required(),
  quantity: Joi.number().required(),
  price: Joi.number().required(),
  alert: Joi.boolean().required(),
  alertQuantity: Joi.number().when("alert", {
    is: true,
    then: Joi.required(),
    otherwise: Joi.optional(),
  }),
});

export const updateProductSchema = Joi.object({
  quantity: Joi.number(),
  price: Joi.number(),
  dosageStrengthNumber: Joi.number(),
  dosageStrengthUnit: Joi.string(),
  alert: Joi.boolean(),
  alertQuantity: Joi.number().when("alert", {
    is: true,
    then: Joi.required(),
    otherwise: Joi.optional(),
  }),
});

export const createProcurementSchema = Joi.object({
  itemName: Joi.string().required(),
  category: Joi.string().required(),
  brand: Joi.string().required(),
  dosageStrengthNumber: Joi.number().required(),
  dosageStrengthUnit: Joi.string().optional(),
  quantity: Joi.number().required(),
  price: Joi.number().required(),
  alert: Joi.boolean().optional(),
  alertQuantity: Joi.number()
    .when("alert", {
      is: true,
      then: Joi.required(),
      otherwise: Joi.optional(),
    })
    .optional(),
  quantityNumber: Joi.number().required(),
  quantityUnit: Joi.string().required(),
  sendMail: Joi.string().required(),
});

export const updateProcurementSchema = Joi.object({
  // status: Joi.string().required(),
  quantityNumber: Joi.number(),
  quantityUnit: Joi.string(),
});
