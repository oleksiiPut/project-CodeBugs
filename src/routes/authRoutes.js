// src/routes/authRoutes.js
import { Router } from 'express';
import { celebrate } from 'celebrate';
import { registerUser } from '../controllers/auth/registerUser.js';
import { logoutUser } from '../controllers/auth/logoutUser.js';
import { refreshUserSession } from '../controllers/auth/refreshUserSession.js';
import { registerUserSchema } from '../validations/authValidation.js';

const authRouter = Router();

authRouter.post('/register', celebrate(registerUserSchema), registerUser);
authRouter.post('/logout', logoutUser);
authRouter.post('/refresh', refreshUserSession);

export default authRouter;
