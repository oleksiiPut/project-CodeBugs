import { Router } from 'express';
import { celebrate } from 'celebrate';
import { authenticate } from '../middleware/authenticate.js';
import { getCurrentUser } from '../controllers/users/getCurrentUser.js';
import { getSavedArticles } from '../controllers/users/getSavedArticles.js';
import { getCurrentUserArticles } from '../controllers/users/getCurrentUserArticles.js';
import { getAllUsers } from '../controllers/users/getAllUsers.js';
import { getSavedArticlesSchema } from '../validations/userValidation.js';

const usersRouter = Router();

usersRouter.get('/me', authenticate, getCurrentUser);

usersRouter.get(
  '/me/saved',
  authenticate,
  celebrate(getSavedArticlesSchema),
  getSavedArticles,
);

usersRouter.get('/me/articles', authenticate, getCurrentUserArticles);

usersRouter.get('/', getAllUsers);

export default usersRouter;
