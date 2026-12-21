import { UserModel } from '../../models/user.js';

export const getAllUsers = async (req, res, next) => {
  try {
    const page = Math.max(Number.parseInt(req.query.page, 10) || 1, 1);
    const limit = Math.min(
      Math.max(Number.parseInt(req.query.limit, 10) || 12, 1),
      50,
    );
    const skip = (page - 1) * limit;

    const [users, totalItems] = await Promise.all([
      UserModel.find()
        .select('-password -__v')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      UserModel.countDocuments(),
    ]);

    const totalPages = Math.max(Math.ceil(totalItems / limit), 1);

    res.status(200).json({
      status: 200,
      message: 'Users fetched successfully',
      data: {
        users,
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
