import createHttpError from 'http-errors';
import { ArticleModel } from '../../models/article.js';

export const getCurrentUserArticles = async (req, res, next) => {
  try {
    const userId = req.user?._id ?? req.user?.id;
    if (!userId) {
      throw createHttpError(401, 'Unauthorized');
    }

    const page = Math.max(Number.parseInt(req.query.page, 10) || 1, 1);
    const limit = Math.min(
      Math.max(Number.parseInt(req.query.limit, 10) || 10, 1),
      50,
    );
    const skip = (page - 1) * limit;

    const filter = { ownerId: userId };

    const [articles, totalItems] = await Promise.all([
      ArticleModel.find(filter)
        .sort({ date: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      ArticleModel.countDocuments(filter),
    ]);

    const totalPages = Math.max(Math.ceil(totalItems / limit), 1);

    res.status(200).json({
      status: 200,
      message: 'Current user articles fetched successfully',
      data: {
        articles,
        pagination: {
          page,
          limit,
          totalItems,
          totalPages,
        },
      },
    });
  } catch (error) {
    next(error);
  }
};
