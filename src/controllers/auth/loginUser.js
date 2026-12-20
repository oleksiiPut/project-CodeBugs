import createHttpError from 'http-errors';
import { UserModel } from '../../models/user.js';
import bcrypt from 'bcrypt';
import { SessionModel } from '../../models/session.js';
import { createSession, setSessionCookies } from '../../services/auth.js';

export const loginUser = async (req, res) => {
  const { email, password } = req.body;

  // Перетворюємо email на малі літери
  const normalizedEmail = email.toLowerCase();

  // Перевіряємо, чи користувач з такою поштою існує
  const user = await UserModel.findOne({
    email: normalizedEmail,
  });

  if (!user) {
    throw createHttpError(401, 'Invalid credentials');
  }

  // Порівнюємо хеш пароля з паролем, який ввів користувач
  const isValidPassword = await bcrypt.compare(password, user.password);

  if (!isValidPassword) {
    throw createHttpError(401, 'Invalid credentials');
  }

  // Видаляємо стару сесію користувача
  await SessionModel.deleteOne({ userId: user._id });

  // Створюємо нову сесію
  const newSession = await createSession(user._id);

  // Встановлюємо cookies
  setSessionCookies(res, newSession);

  // Повертаємо дані користувача
  res.status(200).json(user);
};
