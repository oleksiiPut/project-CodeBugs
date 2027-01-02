import { Router } from 'express';
import { celebrate } from 'celebrate';
import { getAllArticles } from '../controllers/articles/getAllArticles.js';
import { getRecommendedArticles } from '../controllers/articles/getRecommendedArticles.js';
import { getArticleById } from '../controllers/articles/getArticleById.js';
import { createArticle } from '../controllers/articles/createArticle.js';
import {
  getArticlesSchema,
  getRecommendedArticlesSchema,
  articleIdSchema,
  createArticleSchema,
} from '../validations/articlesValidation.js';
import { authenticate } from '../middleware/authenticate.js';
import { upload } from '../middleware/multer.js';

const articlesRouter = Router();

articlesRouter.get('/', celebrate(getArticlesSchema), getAllArticles);

articlesRouter.get(
  '/recommended',
  celebrate(getRecommendedArticlesSchema),
  getRecommendedArticles,
);

articlesRouter.get('/:articleId', celebrate(articleIdSchema), getArticleById);

articlesRouter.post(
  '/',
  authenticate,
  upload.single('img'),
  celebrate(createArticleSchema),
  createArticle,
);

export default articlesRouter;
