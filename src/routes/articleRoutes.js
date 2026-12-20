import { Router } from 'express';
import { celebrate } from 'celebrate';
import { getAllArticles } from '../controllers/articles/getAllArticles.js';
import { getArticlesSchema } from '../validations/articlesValidation.js';

const articlesRouter = Router();

articlesRouter.get('/', celebrate(getArticlesSchema), getAllArticles);

export default articlesRouter;
