import createHttpError from 'http-errors';
import mongoose from 'mongoose';
import { ArticleModel } from '../../models/article.js';

export const getArticleById = async (req, res) => {
  const { articleId } = req.params;

  if (!mongoose.isValidObjectId(articleId)) {
    throw createHttpError(400, 'Invalid article ID');
  }

  const article = await ArticleModel.findById(articleId).lean();

  if (!article) {
    throw createHttpError(404, 'Article not found');
  }

  res.status(200).json({ article });
};
