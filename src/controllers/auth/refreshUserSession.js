import createHttpError from 'http-errors';
import { isObjectIdOrHexString } from 'mongoose';
import { SessionModel } from '../../models/session.js';
import {
  clearSessionCookies,
  createSession,
  setSessionCookies,
} from '../../services/auth.js';

export const refreshUserSession = async (req, res) => {
  const { sessionId, refreshToken } = req.cookies;

  if (
    !isObjectIdOrHexString(sessionId) ||
    typeof refreshToken !== 'string' ||
    !refreshToken
  ) {
    clearSessionCookies(res);
    throw createHttpError(401, 'Invalid session credentials');
  }

  // Лише один запит може використати поточну сесію для оновлення.
  const session = await SessionModel.findOneAndDelete({
    _id: sessionId,
    refreshToken,
  });

  if (!session || session.refreshTokenValidUntil <= new Date()) {
    clearSessionCookies(res);
    throw createHttpError(401, 'Invalid or expired session');
  }

  const newSession = await createSession(session.userId);
  setSessionCookies(res, newSession);
  res.status(200).json({ message: 'Session refreshed' });
};

export const requestResetEmail = (req, res) => {
  res.json('Request reset email OK');
};

export const resetPassword = (req, res) => {
  res.json('Reset password OK');
};
