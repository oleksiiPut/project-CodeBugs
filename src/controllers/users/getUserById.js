import createHttpError from 'http-errors';
import { ArticleModel } from '../../models/article.js';
import { UserModel } from '../../models/user.js';

export const getUserById = async (req, res, next) => {
  try {
    const { userId } = req.params;
    const page = Number(req.query.page ?? 1);
    const perPage = Number(req.query.perPage ?? 6);

    const user = await UserModel.findById(userId)
      .select('_id name avatarUrl')
      .lean();

    if (!user) {
      throw createHttpError(404, 'Author not found');
    }

    const filter = { ownerId: userId };
    const [articles, totalArticles] = await Promise.all([
      ArticleModel.find(filter)
        .populate('category', 'name')
        .populate('ownerId', 'name avatarUrl')
        .sort({ date: -1, _id: -1 })
        .skip((page - 1) * perPage)
        .limit(perPage)
        .lean(),
      ArticleModel.countDocuments(filter),
    ]);

    return res.status(200).json({
      user: { ...user, articlesAmount: totalArticles },
      page,
      perPage,
      totalArticles,
      totalPages: Math.ceil(totalArticles / perPage),
      articles,
    });
  } catch (error) {
    return next(error);
  }
};
