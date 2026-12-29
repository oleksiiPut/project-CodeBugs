import { ArticleModel } from '../../models/article.js';

export const getRecommendedArticles = async (req, res, next) => {
  try {
    const {
      page = 1,
      perPage = 3,
      articleId,
    } = req.query;

    const currentArticle = await ArticleModel.findById(articleId).select('category');

    if (!currentArticle) {
      return res.status(404).json({
        message: 'Article not found',
      });
    }

    const skip = (page -1) * perPage;
    const limit = perPage;

    const filter = {
      category: { $eq: currentArticle.category },
      _id: { $ne: currentArticle._id },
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
  } catch (error) {
    next(error);
  }
};


