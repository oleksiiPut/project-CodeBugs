import { Router } from 'express';
import { authenticate } from '../middleware/authenticate.js';
import { getCurrentUser } from '../controllers/users/getCurrentUser.js';

const usersRouter = Router();

usersRouter.get('/me', authenticate, getCurrentUser);

export default usersRouter;
