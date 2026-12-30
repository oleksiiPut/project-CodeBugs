import bcrypt from 'bcrypt';
import createHttpError from 'http-errors';
import { UserModel } from '../../models/user.js';
import { createSession, setSessionCookies } from '../../services/auth.js';

export const registerUser = async (req, res) => {
  const { name, email, password } = req.body;

  const existingUser = await UserModel.findOne({ email: email.toLowerCase() });
  if (existingUser) {
    throw createHttpError(409, 'Email in use');
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  let user;
  try {
    user = await UserModel.create({
      name,
      email,
      password: hashedPassword,
    });
  } catch (error) {
    if (error.code === 11000) {
      throw createHttpError(409, 'Email in use');
    }
    throw error;
  }

  const session = await createSession(user._id);
  setSessionCookies(res, session);

  res.status(201).json(user);
};
