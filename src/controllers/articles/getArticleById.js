import createHttpError from 'http-errors';
import { ArticleModel } from '../../models/article.js';

export const getArticleById = async (req, res) => {
  const { articleId } = req.params;

  const article = await ArticleModel.findById(articleId)
    .populate('ownerId', 'name avatarUrl')
    .populate('category', 'name slug')
    .lean();

  if (!article) {
    throw createHttpError(404, 'Article not found');
  }

  res.status(200).json(article);
};
