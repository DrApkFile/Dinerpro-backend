import Joi from "joi";

export const updateProviderSchema = Joi.object({
  provider_name: Joi.string(),
  provider_address: Joi.string(),
})

export const addStaffSchema = Joi.object({
  email: Joi.string().email().required(),
  start_date: Joi.date().required(),
});

export const inviteStaffSchema = Joi.object({
  email: Joi.string().email().required(),
});
