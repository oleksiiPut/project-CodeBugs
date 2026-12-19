import { Router } from "express";
import { celebrate } from 'celebrate';
import { getArticles} from "../controllers/articles/getAllArticles.js";
import { getArticlesSchema } from "../validations/articlesValidation.js";

const router = Router();

//router.use('/articles', authenticate);

router.get('/',
  celebrate(getArticlesSchema),
    getArticles);

   export default router;
