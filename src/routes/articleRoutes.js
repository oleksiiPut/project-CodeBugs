import { Router } from 'express';
import { authenticate } from '../middleware/authenticate.js';
import { createArticle } from '../controllers/articles/createArticle.js';
import { celebrate } from 'celebrate';
import { getAllArticles } from '../controllers/articles/getAllArticles.js';
import { getArticleById } from '../controllers/articles/getArticleById.js';
import {
  getArticlesSchema,
  articleIdSchema,
} from '../validations/articlesValidation.js';
const articlesRouter = Router();

// Створення статті — приватний маршрут
articlesRouter.post('/', authenticate, createArticle);

articlesRouter.get('/', celebrate(getArticlesSchema), getAllArticles);

articlesRouter.get('/:articleId', celebrate(articleIdSchema), getArticleById);

export default articlesRouter;
