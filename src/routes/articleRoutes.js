import { Router } from 'express';
import { celebrate } from 'celebrate';
import { authenticate } from '../middleware/authenticate.js';
import { getAllArticles } from '../controllers/articles/getAllArticles.js';
import { getArticleById } from '../controllers/articles/getArticleById.js';
import {
  getArticlesSchema,
  articleIdSchema,
} from '../validations/articlesValidation.js';

const articlesRouter = Router();

articlesRouter.get('/', celebrate(getArticlesSchema), getAllArticles);

articlesRouter.get('/:articleId', celebrate(articleIdSchema), getArticleById);

export default articlesRouter;
