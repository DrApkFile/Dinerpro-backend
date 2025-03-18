import Joi from "joi";

const ProviderType = ["hospital", "lab", "HMO", "pharmacy"];
const gender = ["male", "female"];

export const createProviderSchema = Joi.object({
  first_name: Joi.string().required(),
  last_name: Joi.string().required(),
  email: Joi.string().email().required(),
  password: Joi.string().required().min(8),
  address: Joi.string().optional(),
  phone_number: Joi.string().optional(),
  date_of_birth: Joi.date().required(),
  gender: Joi.string()
    .valid(...gender)
    .required(),
  provider_name: Joi.string().required(),
  provider_type: Joi.string()
    .valid(...ProviderType)
    .required(),
  provider_address: Joi.string().required(),
  medical_license_id: Joi.string().required(),
});

export const registerSchema = Joi.object({
  first_name: Joi.string().required(),
  last_name: Joi.string().required(),
  email: Joi.string().email().required(),
  password: Joi.string().required().min(8),
  role: Joi.string().required(),
  // address: Joi.string().optional(),
  // phone_number: Joi.string().optional(),
  // date_of_birth: Joi.date().required(),
  // gender: Joi.string()
  //   .valid(...gender)
  //   .required(),
});

export const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required(),
});

export const updateEmailSchema = Joi.object({
  email: Joi.string().email().required(),
});
