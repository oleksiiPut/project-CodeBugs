import { Router } from 'express';
import { celebrate } from 'celebrate';
import { getAllArticles } from '../controllers/articles/getAllArticles.js';
import { getRecommendedArticles } from '../controllers/articles/getRecommendedArticles.js';
import { getArticleById } from '../controllers/articles/getArticleById.js';
import {
  getArticlesSchema,
  getRecommendedArticlesSchema,
  articleIdSchema,
} from '../validations/articlesValidation.js';

const articlesRouter = Router();

articlesRouter.get('/', celebrate(getArticlesSchema), getAllArticles);
articlesRouter.get('/recommended', celebrate(getRecommendedArticlesSchema), getRecommendedArticles);
articlesRouter.get('/:articleId', celebrate(articleIdSchema), getArticleById);

export default articlesRouter;
