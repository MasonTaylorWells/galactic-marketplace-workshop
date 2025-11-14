import { Router } from 'express';
import { getProductReviews, createReview } from '../controllers/review.controller';
import { authenticateToken } from '../middleware/auth';

const router = Router();

router.get('/product/:productId', getProductReviews);
router.post('/product/:productId', authenticateToken, createReview);

export default router;
