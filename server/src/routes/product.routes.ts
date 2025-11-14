import { Router } from 'express';
import { getProducts, getProductById, getCategories, updateStock } from '../controllers/product.controller';
import { authenticateToken, requireAdmin } from '../middleware/auth';

const router = Router();

router.get('/', getProducts);
router.get('/categories', getCategories);
router.get('/:id', getProductById);
router.patch('/:id/stock', authenticateToken, requireAdmin, updateStock);

export default router;
