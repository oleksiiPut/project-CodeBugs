import { Router } from 'express';
import { celebrate } from 'celebrate';
import { users } from '../controllers/index.js';
import { authenticate } from '../middleware/authenticate.js';
import { getSavedArticlesSchema } from '../validations/userValidation.js';

const usersRouter = Router();

usersRouter.get(
  '/me/saved',
  authenticate,
  celebrate(getSavedArticlesSchema),
  users.getSavedArticles,
);

export default usersRouter;
