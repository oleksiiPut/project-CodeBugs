import { UserModel } from '../../models/user.js';
import { ArticleModel } from '../../models/article.js';

export const getAllUsers = async (req, res, next) => {
  try {
    const rawPage = Number(req.query.page);
    const rawPerPage = Number(req.query.perPage);
    const page = Number.isInteger(rawPage) && rawPage > 0 ? rawPage : 1;
    const perPage =
      Number.isInteger(rawPerPage) && rawPerPage > 0
        ? Math.min(rawPerPage, 50)
        : 12;
    const skip = (page - 1) * perPage;

    const [users, totalUsers] = await Promise.all([
      UserModel.find()
        .select('_id name avatarUrl')
        .sort({ createdAt: -1, _id: -1 })
        .skip(skip)
        .limit(perPage)
        .lean(),
      UserModel.countDocuments(),
    ]);

    const authorIds = users.map((user) => user._id);
    const counts = authorIds.length
      ? await ArticleModel.aggregate([
          { $match: { ownerId: { $in: authorIds } } },
          { $group: { _id: '$ownerId', count: { $sum: 1 } } },
        ])
      : [];

    const countsByAuthor = new Map(
      counts.map((item) => [String(item._id), item.count]),
    );

    const authors = users.map((user) => ({
      _id: user._id,
      name: user.name,
      avatarUrl: user.avatarUrl ?? '',
      articlesAmount: countsByAuthor.get(String(user._id)) ?? 0,
    }));

    res.status(200).json({
      page,
      perPage,
      totalUsers,
      totalPages: Math.ceil(totalUsers / perPage),
      users: authors,
    });
  } catch (error) {
    next(error);
  }
};
