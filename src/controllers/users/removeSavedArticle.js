import mongoose from 'mongoose';
import createHttpError from 'http-errors';
import { UserModel } from '../../models/user.js';
import { ArticleModel } from '../../models/article.js';

export const removeSavedArticle = async (req, res) => {
  const { articleId } = req.params;
  const userId = req.user._id;

  const session = await mongoose.startSession();
  let updatedUser = null;

  try {
    await session.withTransaction(async () => {
      const modifiedUser = await UserModel.findOneAndUpdate(
        { _id: userId, savedArticles: articleId },
        { $pull: { savedArticles: articleId } },
        { returnDocument: 'after', session },
      );

      if (modifiedUser) {
        await ArticleModel.findOneAndUpdate(
          { _id: articleId, ownerId: { $ne: userId }, rate: { $gt: 0 } },
          { $inc: { rate: -1 } },
          { session },
        );
        updatedUser = modifiedUser;
      } else {
        updatedUser = await UserModel.findById(userId).session(session);
        if (!updatedUser) {
          throw createHttpError(404, 'User not found');
        }
      }
    });
  } finally {
    await session.endSession();
  }

  res.status(200).json({
    savedArticles: updatedUser.savedArticles,
  });
};
