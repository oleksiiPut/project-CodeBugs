import { UserModel } from '../../models/user';

export const getUserById = async (req, res) => {
  const { id } = req.params;
  const user = await UserModel.findById(id);

  if (!user) {
    return res.status(404).json('Student not found');
  }

  res.status(200).json(user);
};
