import { SessionModel } from '../../models/session.js';
import { clearSessionCookies } from '../../services/auth.js';

export const logoutUser = async (req, res) => {
  await SessionModel.deleteOne({
    _id: req.cookies.sessionId,
    userId: req.user._id,
  });

  clearSessionCookies(res);
  res.status(204).send();
};
