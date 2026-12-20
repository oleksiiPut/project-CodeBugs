import { ArticleModel } from '../../models/article.js';

export const getSavedArticles = async (req, res) => {
  const page = Number(req.query.page) || 1;
  const perPage = Number(req.query.perPage) || 6;
  const skip = (page - 1) * perPage;
  const filter = { _id: { $in: req.user.savedArticles } };
  const [totalArticles, articles] = await Promise.all([
    ArticleModel.countDocuments(filter),
    ArticleModel.find(filter)
      .skip(skip)
      .limit(perPage)
      .populate('category', 'name')
      .populate('ownerId', 'name avatarUrl'),
  ]);
  const totalPages = Math.ceil(totalArticles / perPage);
  res.status(200).json({ page, perPage, totalArticles, totalPages, articles });

};
