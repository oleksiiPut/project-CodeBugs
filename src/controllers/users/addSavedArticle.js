import createHttpError from 'http-errors';
import { UserModel } from '../../models/user.js';
import { ArticleModel } from '../../models/article.js';

export const addSavedArticle = async (req, res) => {
  const { articleId } = req.params;

  const article = await ArticleModel.findById(articleId);
  if (!article) {
    throw createHttpError(404, 'Article not found');
  }

  const updatedUser = await UserModel.findByIdAndUpdate(
    req.user._id,
    { $addToSet: { savedArticles: articleId } },
    { returnDocument: 'after' },
  );

  if (!updatedUser) {
    throw createHttpError(404, 'User not found');
  }

  res.status(200).json({
    savedArticles: updatedUser.savedArticles,
  });
};
