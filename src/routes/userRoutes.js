import { Router } from 'express';
import { celebrate } from 'celebrate';
import { authenticate } from '../middleware/authenticate.js';
import { getCurrentUser } from '../controllers/users/getCurrentUser.js';
import { updateCurrentUser } from '../controllers/users/updateCurrentUser.js';
import { getSavedArticles } from '../controllers/users/getSavedArticles.js';
import { addSavedArticle } from '../controllers/users/addSavedArticle.js';
import { removeSavedArticle } from '../controllers/users/removeSavedArticle.js';
import { getCurrentUserArticles } from '../controllers/users/getCurrentUserArticles.js';
import { getAllUsers } from '../controllers/users/getAllUsers.js';
import { getUserById } from '../controllers/users/getUserById.js';
import {
  getSavedArticlesSchema,
  getCurrentUserArticlesSchema,
  getAllUsersSchema,
  getUserByIdSchema,
  savedArticleSchema,
  updateCurrentUserSchema,
} from '../validations/userValidation.js';
import { upload } from '../middleware/multer.js';

const usersRouter = Router();

usersRouter.get('/me', authenticate, getCurrentUser);

usersRouter.patch(
  '/me',
  authenticate,
  upload.single('avatar'),
  celebrate(updateCurrentUserSchema),
  updateCurrentUser,
);

usersRouter.get(
  '/me/saved',
  authenticate,
  celebrate(getSavedArticlesSchema),
  getSavedArticles,
);

usersRouter.post(
  '/me/saved/:articleId',
  authenticate,
  celebrate(savedArticleSchema),
  addSavedArticle,
);

usersRouter.delete(
  '/me/saved/:articleId',
  authenticate,
  celebrate(savedArticleSchema),
  removeSavedArticle,
);

usersRouter.get(
  '/me/articles',
  authenticate,
  celebrate(getCurrentUserArticlesSchema),
  getCurrentUserArticles,
);

usersRouter.get('/', celebrate(getAllUsersSchema), getAllUsers);

usersRouter.get('/:userId', celebrate(getUserByIdSchema), getUserById);

export default usersRouter;
