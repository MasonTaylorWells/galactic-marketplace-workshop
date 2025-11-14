import { Request, Response } from 'express';
import { db } from '../config/database';
import { Review } from '../types';

export const getProductReviews = (req: Request, res: Response) => {
  try {
    const { productId } = req.params;

    const reviews = db.prepare(`
      SELECT r.*, u.name as user_name, u.planet as user_planet
      FROM reviews r
      JOIN users u ON r.user_id = u.id
      WHERE r.product_id = ?
      ORDER BY r.created_at DESC
    `).all(productId) as any[];

    const reviewsWithUser = reviews.map(review => ({
      id: review.id,
      product_id: review.product_id,
      user_id: review.user_id,
      rating: review.rating,
      title: review.title,
      comment: review.comment,
      created_at: review.created_at,
      user: {
        name: review.user_name,
        planet: review.user_planet
      }
    }));

    res.json({ reviews: reviewsWithUser });
  } catch (error) {
    console.error('Get reviews error:', error);
    res.status(500).json({ error: 'Failed to fetch reviews' });
  }
};

export const createReview = (req: Request, res: Response) => {
  try {
    const authReq = req as any;
    const userId = authReq.user?.userId;
    const { productId } = req.params;
    const { rating, title, comment } = req.body;

    // Check if user already reviewed this product
    const existingReview = db.prepare('SELECT id FROM reviews WHERE product_id = ? AND user_id = ?')
      .get(productId, userId);

    if (existingReview) {
      return res.status(400).json({ error: 'You have already reviewed this product' });
    }

    // Insert review
    const result = db.prepare(`
      INSERT INTO reviews (product_id, user_id, rating, title, comment)
      VALUES (?, ?, ?, ?, ?)
    `).run(productId, userId, rating, title, comment);

    // Update product rating
    const stats = db.prepare(`
      SELECT AVG(rating) as avg_rating, COUNT(*) as review_count
      FROM reviews
      WHERE product_id = ?
    `).get(productId) as any;

    db.prepare(`
      UPDATE products
      SET rating = ?, review_count = ?
      WHERE id = ?
    `).run(stats.avg_rating, stats.review_count, productId);

    res.status(201).json({
      success: true,
      reviewId: result.lastInsertRowid
    });
  } catch (error) {
    console.error('Create review error:', error);
    res.status(500).json({ error: 'Failed to create review' });
  }
};
