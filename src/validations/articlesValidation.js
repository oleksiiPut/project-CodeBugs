import { Joi, Segments } from 'celebrate';

export const getArticlesSchema = {
  [Segments.QUERY]: Joi.object({
    page: Joi.number().integer().min(1).default(1),
    perPage: Joi.number().integer().min(1).max(20).default(8),
    category: Joi.string().hex().length(24).optional(),
    type: Joi.string().valid('popular').optional(),
  }),
};

export const getRecommendedArticlesSchema = {
  [Segments.QUERY]: Joi.object({
    page: Joi.number().integer().min(1).default(1),
    perPage: Joi.number().integer().min(1).max(20).default(3),
    category: Joi.string().hex().length(24).required(),
  }),
};

export const articleIdSchema = {
  [Segments.PARAMS]: Joi.object({
    articleId: Joi.string().hex().length(24).required(),
  }),
};
