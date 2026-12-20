// src/controllers/auth/logoutUser.js
import { SessionModel } from '../../models/session.js';

const cookieClearOptions = {
  httpOnly: true,
  sameSite: 'lax',
  path: '/',
};

export const logoutUser = async (req, res, next) => {
  try {
    const { sessionId } = req.cookies ?? {};

    if (sessionId) {
      await SessionModel.findByIdAndDelete(sessionId);
    }

    res.clearCookie('accessToken', cookieClearOptions);
    res.clearCookie('refreshToken', cookieClearOptions);
    res.clearCookie('sessionId', cookieClearOptions);

    return res.status(204).send();
  } catch (error) {
    return next(error);
  }
};
