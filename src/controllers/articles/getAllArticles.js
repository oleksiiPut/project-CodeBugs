import { ArticleModel } from "../../models/article.js";

export const getArticles = async (req, res) => {

  const { page=1, perPage=8 , category, type } = req.query;

  const skip = (page - 1) * perPage;
  const limit = perPage;
  const filter = {
    //ownerId: {$eq: req.user._id},
  };

  if (category !== undefined)
  {
    filter.category = { $eq: category };
  }

  const sortOptions = type === "popular"
    ? { rate: -1, date: -1, _id: -1 }
    : { date: -1, _id: -1 };


  // Виконуємо одразу два запити паралельно
  const [totalArticles, articles] = await Promise.all([
    ArticleModel.countDocuments(filter),
    ArticleModel.find(filter)
      .sort(sortOptions)
      .skip(skip)
      .limit(limit)
      .populate('ownerId', 'name avatarUrl')// !!!треба перевірити назви в моделі User
    .populate('category', 'name slug'),
  ]);

	// Обчислюємо загальну кількість «сторінок»
  const totalPages = Math.ceil(totalArticles / perPage);

  res.status(200).json({
    page,
    perPage,
    totalArticles,
    totalPages,
    articles,
  });
};
