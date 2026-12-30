import createHttpError from 'http-errors';
import { ArticleModel } from '../../models/article.js';
import { CategoryModel } from '../../models/category.js';
import { saveArticleCoverToCloudinary } from '../../utils/saveFileToCloudinary.js';

export const createArticle = async (req, res) => {
  const { file, user } = req;

  if (!file) {
    throw createHttpError(400, 'No file');
  }

  const categoryExists = await CategoryModel.exists({ _id: req.body.category });
  if (!categoryExists) {
    throw createHttpError(404, 'Category not found');
  }

  const result = await saveArticleCoverToCloudinary(file.buffer);

  const article = await ArticleModel.create({
    ...req.body,
    img: result.secure_url,
    ownerId: user._id,
  });

  res.status(201).json(article);
};
