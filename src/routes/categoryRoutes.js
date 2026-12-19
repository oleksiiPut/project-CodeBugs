import { Router } from 'express';
import { getCategories } from '../controllers/categories/getCategories.js';

const router = Router();

// GET /api/categories
router.get('/', getCategories);

export default router;
