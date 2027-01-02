import createHttpError from 'http-errors';
import { UserModel } from '../../models/user.js';
import { saveFileToCloudinary } from '../../utils/saveFileToCloudinary.js';

export const updateCurrentUser = async (req, res) => {
  const { file, user } = req;
  const isRemoving = req.body?.avatarUrl === '';

  if (!file && !isRemoving) {
    throw createHttpError(400, 'No changes');
  }

  // Є файл: зберігаємо його в Cloudinary. Немає файлу: прибираємо аватар.
  let avatarUrl = '';
  if (file) {
    const result = await saveFileToCloudinary(file.buffer, user._id);
    avatarUrl = result.secure_url;
  }

  const updatedUser = await UserModel.findByIdAndUpdate(
    user._id,
    { avatarUrl },
    { returnDocument: 'after' },
  );

  if (!updatedUser) {
    throw createHttpError(404, 'User not found');
  }

  res.status(200).json(updatedUser);
};
