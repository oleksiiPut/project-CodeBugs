import { celebrate } from 'celebrate';
import { Router } from 'express';
import { authenticate } from '../middleware/authenticate.js';
import { loginUserSchema } from '../validations/authValidation.js';
import { loginUser } from '../controllers/auth/loginUser.js';
import { registerUser } from '../controllers/auth/registerUser.js';
import { logoutUser } from '../controllers/auth/logoutUser.js';
import { refreshUserSession } from '../controllers/auth/refreshUserSession.js';
import { registerUserSchema } from '../validations/authValidation.js';

const authRouter = Router();
// маршрут логіну
authRouter.post('/login', celebrate(loginUserSchema), loginUser);

authRouter.post('/register', celebrate(registerUserSchema), registerUser);
authRouter.post('/logout', authenticate, logoutUser);
authRouter.post('/refresh', refreshUserSession);

export default authRouter;
