import createHttpError from 'http-errors';
import { UserModel } from '../../models/user.js';

export const removeSavedArticle = async (req, res) => {
  const { articleId } = req.params;

  const updatedUser = await UserModel.findByIdAndUpdate(
    req.user._id,
    { $pull: { savedArticles: articleId } },
    { returnDocument: 'after' },
  );

  if (!updatedUser) {
    throw createHttpError(404, 'User not found');
  }

  res.status(200).json({
    savedArticles: updatedUser.savedArticles,
  });
};
