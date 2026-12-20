import { ArticleModel } from '../../models/article.js';

export const getRecommendedArticles = async (req, res) => {

  const {
    page = 1,
    perPage = 3,
    category
  } = req.query;

  if(!category) {
    return res.status(400).json({ message: 'Category is required'});
  }

  const skip = (page -1) * perPage;
  const limit = perPage;

  const filter = {
    category: { $eq: category },
  };

  const sortOptions = { rate: -1, date: -1, _id: -1 };

  const [totalArticles, articles] = await Promise.all([
    ArticleModel.countDocuments(filter),
    ArticleModel.find(filter)
      .sort(sortOptions)
      .skip(skip)
      .limit(limit)
      .populate('ownerId', 'name avatarUrl')
      .populate('category', 'name slug'),
  ]);

  const totalPages = Math.ceil(totalArticles / perPage);

  res.status(200).json({
    page,
    perPage,
    totalArticles,
    totalPages,
    articles,
  });
};


