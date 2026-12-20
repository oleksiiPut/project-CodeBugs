import { celebrate } from 'celebrate';
import { Router } from 'express';
import { loginUserSchema } from '../validations/authValidation.js';
import { loginUser } from '../controllers/auth/loginUser.js';

const authRouter = Router();
// маршрут логіну
authRouter.post('/login', celebrate(loginUserSchema), loginUser);

export default authRouter;
