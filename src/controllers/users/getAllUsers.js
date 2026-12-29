import { UserModel } from '../../models/user.js';
import { ArticleModel } from '../../models/article.js';

export const getAllUsers = async (req, res, next) => {
  try {
    const page = Number(req.query.page) || 1;
    const perPage = Number(req.query.perPage) || 12;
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

    const counts = await ArticleModel.aggregate([
      { $match: { ownerId: { $in: users.map(user => user._id) } } },
      { $group: { _id: '$ownerId', count: { $sum: 1 } } },
    ]);

    const countsByAuthor = new Map(
      counts.map(item => [String(item._id), item.count]),
    );

    const authors = users.map(user => ({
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
