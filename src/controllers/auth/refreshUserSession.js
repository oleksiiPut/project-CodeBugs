// src/controllers/auth/refreshUserSession.js
import crypto from 'node:crypto';
import { SessionModel } from '../../models/session.js';

const ACCESS_TTL_MS = 15 * 60 * 1000;
const REFRESH_TTL_MS = 30 * 24 * 60 * 60 * 1000;

const createToken = () => crypto.randomBytes(32).toString('hex');

const cookieClearOptions = {
  httpOnly: true,
  sameSite: 'lax',
  path: '/',
};

const buildCookieOptions = (maxAge) => ({
  ...cookieClearOptions,
  maxAge,
});

const clearSessionCookies = (res) => {
  res.clearCookie('accessToken', cookieClearOptions);
  res.clearCookie('refreshToken', cookieClearOptions);
  res.clearCookie('sessionId', cookieClearOptions);
};

export const refreshUserSession = async (req, res, next) => {
  try {
    const { sessionId, refreshToken } = req.cookies ?? {};

    if (!sessionId || !refreshToken) {
      clearSessionCookies(res);
      return res.status(401).json({ message: 'Missing session cookies' });
    }

    const session = await SessionModel.findById(sessionId);
    if (!session || session.refreshToken !== refreshToken) {
      clearSessionCookies(res);
      return res.status(401).json({ message: 'Invalid or expired session' });
    }

    if (new Date(session.refreshTokenValidUntil) <= new Date()) {
      await SessionModel.findByIdAndDelete(sessionId);
      clearSessionCookies(res);
      return res.status(401).json({ message: 'Refresh token expired' });
    }

    const now = Date.now();
    session.accessToken = createToken();
    session.refreshToken = createToken();
    session.accessTokenValidUntil = new Date(now + ACCESS_TTL_MS);
    session.refreshTokenValidUntil = new Date(now + REFRESH_TTL_MS);
    await session.save();

    res.cookie(
      'accessToken',
      session.accessToken,
      buildCookieOptions(ACCESS_TTL_MS),
    );
    res.cookie(
      'refreshToken',
      session.refreshToken,
      buildCookieOptions(REFRESH_TTL_MS),
    );
    res.cookie(
      'sessionId',
      String(session._id),
      buildCookieOptions(REFRESH_TTL_MS),
    );

    return res.status(200).json({ message: 'Session refreshed' });
  } catch (error) {
    return next(error);
  }
};

export const requestResetEmail = (req, res) => {
  res.json('Request reset email OK');
};

export const resetPassword = (req, res) => {
  res.json('Reset password OK');
};
