import { UserModel } from '../../models/user.js';

export const getAllUsers = async (req, res, next) => {
  try {
    const page = Number(req.query.page) || 1;
    const perPage = Number(req.query.perPage) || 12;
    const skip = (page - 1) * perPage;

    const [users, totalUsers] = await Promise.all([
      UserModel.find()
        .select('-password -__v')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(perPage)
        .lean(),
      UserModel.countDocuments(),
    ]);

    const totalPages = Math.ceil(totalUsers / perPage);

    res.status(200).json({
      status: 200,
      message: 'Users fetched successfully',
      data: {
        users,
        pagination: {
          page,
          perPage,
          totalUsers,
          totalPages,
        },
      },
    });
  } catch (error) {
    next(error);
  }
};
