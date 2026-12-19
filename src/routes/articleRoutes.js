import { Router } from 'express';
import { articles } from '../controllers/index.js';

const articlesRouter = Router();

articlesRouter.get('/:articleId', articles.getArticleById);

export default articlesRouter;
