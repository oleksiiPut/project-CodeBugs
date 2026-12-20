import { Router } from 'express';
import { celebrate } from 'celebrate';
import { authenticate } from '../middleware/authenticate.js';
import { getCurrentUser } from '../controllers/users/getCurrentUser.js';
import { getSavedArticles } from '../controllers/users/getSavedArticles.js';
import { getSavedArticlesSchema } from '../validations/userValidation.js';

const usersRouter = Router();

usersRouter.get('/me', authenticate, getCurrentUser);

usersRouter.get(
  '/me/saved',
  authenticate,
  celebrate(getSavedArticlesSchema),
  getSavedArticles,
);

export default usersRouter;
