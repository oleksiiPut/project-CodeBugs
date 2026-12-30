import createHttpError from 'http-errors';
import { isObjectIdOrHexString } from 'mongoose';
import { SessionModel } from '../models/session.js';
import { UserModel } from '../models/user.js';

export const authenticate = async (req, res, next) => {
  const { sessionId, accessToken } = req.cookies;

  //  Перевіряємо наявність кукі
  if (
      typeof sessionId !== 'string' ||
      !isObjectIdOrHexString(sessionId) ||
      typeof accessToken !== 'string' ||
      !accessToken
      ) {
    throw createHttpError(401, 'Invalid session credentials');
  }

  // Якщо все ок, шукаємо сесію
  const session = await SessionModel.findOne({
    _id: sessionId,
    accessToken,
  });

  // Якщо такої сесії нема, повертаємо помилку
  if (!session) {
    throw createHttpError(401, 'Session not found');
  }

  // Перевіряємо термін дії access токена
  const isAccessTokenExpired = session.accessTokenValidUntil < new Date();

  if (isAccessTokenExpired) {
    throw createHttpError(401, 'Access token expired');
  }

  // Якщо з токеном все добре і сесія існує, шукаємо користувача
  const user = await UserModel.findById(session.userId);

  // Якщо користувача не знайдено
  if (!user) {
    throw createHttpError(401, 'User not found');
  }

  // Якщо користувач існує, додаємо його до запиту
  req.user = user;

  //  Передаємо управління далі
  next();
};
