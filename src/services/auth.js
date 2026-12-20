import crypto from 'node:crypto';
import { SessionModel } from '../models/session.js';
import { FIFTEEN_MINUTES, THIRTY_DAYS } from '../constants/index.js';


export const createSession = async (userId) => {
  const accessToken = crypto.randomBytes(30).toString('base64');
  const refreshToken = crypto.randomBytes(30).toString('base64');

  return SessionModel.create({
    userId,
    accessToken,
    refreshToken,
    accessTokenValidUntil: new Date(Date.now() + FIFTEEN_MINUTES),
    refreshTokenValidUntil: new Date(Date.now() + THIRTY_DAYS),
  });
};

export const setSessionCookies = (res, session) => {
  const options = {
    httpOnly: true,
    secure: true,
    sameSite: 'none',
  };

  res.cookie('accessToken', session.accessToken, {
    ...options,
    maxAge: FIFTEEN_MINUTES,
  });
  res.cookie('refreshToken', session.refreshToken, {
    ...options,
    maxAge: THIRTY_DAYS,
  });
  res.cookie('sessionId', session._id.toString(), {
    ...options,
    maxAge: THIRTY_DAYS,
  });
};
