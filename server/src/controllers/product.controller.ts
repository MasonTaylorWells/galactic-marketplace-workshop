import { Request, Response } from 'express';
import { db } from '../config/database';
import { Product } from '../types';

export const getProducts = (req: Request, res: Response) => {
  try {
    const { category, search, minPrice, maxPrice, sort } = req.query;

    let query = 'SELECT * FROM products WHERE 1=1';
    const params: any[] = [];

    if (category && category !== 'all') {
      query += ' AND category = ?';
      params.push(category);
    }

    if (search) {
      query += ' AND (name LIKE ? OR description LIKE ? OR manufacturer LIKE ?)';
      const searchTerm = `%${search}%`;
      params.push(searchTerm, searchTerm, searchTerm);
    }

    if (minPrice) {
      query += ' AND price >= ?';
      params.push(Number(minPrice));
    }

    if (maxPrice) {
      query += ' AND price <= ?';
      params.push(Number(maxPrice));
    }

    // Sorting
    switch (sort) {
      case 'price-asc':
        query += ' ORDER BY price ASC';
        break;
      case 'price-desc':
        query += ' ORDER BY price DESC';
        break;
      case 'rating':
        query += ' ORDER BY rating DESC';
        break;
      case 'newest':
        query += ' ORDER BY created_at DESC';
        break;
      default:
        query += ' ORDER BY featured DESC, created_at DESC';
    }

    const products = db.prepare(query).all(...params) as Product[];

    // Parse specs JSON
    const productsWithSpecs = products.map(product => ({
      ...product,
      specs: product.specs ? JSON.parse(product.specs as any) : null,
      featured: Boolean(product.featured)
    }));

    res.json({ products: productsWithSpecs });
  } catch (error) {
    console.error('Get products error:', error);
    res.status(500).json({ error: 'Failed to fetch products' });
  }
};

export const getProductById = (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const product = db.prepare('SELECT * FROM products WHERE id = ?').get(id) as Product | undefined;

    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    const productWithSpecs = {
      ...product,
      specs: product.specs ? JSON.parse(product.specs as any) : null,
      featured: Boolean(product.featured)
    };

    res.json({ product: productWithSpecs });
  } catch (error) {
    console.error('Get product error:', error);
    res.status(500).json({ error: 'Failed to fetch product' });
  }
};

export const getCategories = (_req: Request, res: Response) => {
  try {
    const categories = [
      { id: 'spaceship-parts', name: 'Spaceship Parts', icon: 'PARTS' },
      { id: 'travel-packages', name: 'Travel Packages', icon: 'TRAVEL' },
      { id: 'exotic-goods', name: 'Exotic Goods', icon: 'GOODS' },
      { id: 'spacecraft', name: 'Spacecraft', icon: 'CRAFT' }
    ];

    res.json({ categories });
  } catch (error) {
    console.error('Get categories error:', error);
    res.status(500).json({ error: 'Failed to fetch categories' });
  }
};

export const updateStock = (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { stock_quantity } = req.body;

    db.prepare('UPDATE products SET stock_quantity = ? WHERE id = ?').run(stock_quantity, id);

    res.json({ success: true, message: 'Stock updated successfully' });
  } catch (error) {
    console.error('Update stock error:', error);
    res.status(500).json({ error: 'Failed to update stock' });
  }
};
