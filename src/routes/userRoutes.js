import { Router } from 'express';
import { authenticate } from '../middleware/authenticate.js';

import { getCurrentUser } from '../controllers/users/getCurrentUser.js';
import { getCurrentUserArticles } from '../controllers/users/getCurrentUserArticles.js';
import { getSavedArticles } from '../controllers/users/getSavedArticles.js';
import { saveArticle } from '../controllers/users/saveArticle.js';
import { removeArticle } from '../controllers/users/removeArticle.js';

const usersRouter = Router();

// Отримання поточного користувача
usersRouter.get('/current', authenticate, getCurrentUser);

// Отримання власних статей
usersRouter.get('/my-articles', authenticate, getCurrentUserArticles);

// Отримання збережених статей
usersRouter.get('/saved-articles', authenticate, getSavedArticles);

// Додавання статті до збережених
usersRouter.post('/saved-articles/:articleId', authenticate, saveArticle);

// Видалення статті зі збережених
usersRouter.delete('/saved-articles/:articleId', authenticate, removeArticle);

export default usersRouter;
