import { Joi, Segments } from 'celebrate';

export const loginUserSchema = {
  [Segments.BODY]: Joi.object({
    email: Joi.string().trim().email().max(64).required(),
    password: Joi.string().min(8).max(128).required(),
  }),
};
export const registerUserSchema = {
  [Segments.BODY]: Joi.object({
    name: Joi.string().trim().max(32).required(),
    email: Joi.string().trim().email().max(64).required(),
    password: Joi.string().min(8).max(128).required(),
  }),
};
