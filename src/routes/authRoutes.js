import { celebrate } from 'celebrate';
import { Router } from 'express';
import { loginUserSchema } from '../validations/authValidation.js';
import { loginUser } from '../controllers/auth/loginUser.js';
import { registerUser } from '../controllers/auth/registerUser.js';
import { registerUserSchema } from '../validations/authValidation.js';

const authRouter = Router();
// маршрут логіну
authRouter.post('/login', celebrate(loginUserSchema), loginUser);

authRouter.post('/register', celebrate(registerUserSchema), registerUser);

export default authRouter;
