import { Router } from 'express';
import { authenticate } from '../middleware/authenticate.js';
import { createArticle } from '../controllers/articles/createArticle.js';

const articlesRouter = Router();

// Створення статті — приватний маршрут
articlesRouter.post('/', authenticate, createArticle);

export default articlesRouter;
