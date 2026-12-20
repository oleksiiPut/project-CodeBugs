import { Router } from 'express';
import { celebrate } from 'celebrate';
import { articles } from '../controllers/index.js';
import { getArticlesSchema, getRecommendedArticlesSchema, articleIdSchema } from '../validations/articlesValidation.js';

const articlesRouter = Router();

articlesRouter.get('/', celebrate(getArticlesSchema), articles.getAllArticles);
articlesRouter.get('/recommended', celebrate(getRecommendedArticlesSchema), articles.getRecommendedArticles);
articlesRouter.get('/:articleId', celebrate(articleIdSchema), articles.getArticleById);

export default articlesRouter;
