import { Request, Response } from 'express';
import { db } from '../config/database';
import { Order, OrderItem } from '../types';

function generateTrackingNumber(): string {
  const prefix = 'GM';
  const random = Math.random().toString(36).substring(2, 10).toUpperCase();
  return `${prefix}-${random}`;
}

export const createOrder = (req: Request, res: Response) => {
  try {
    const authReq = req as any;
    const userId = authReq.user?.userId;
    const { items, shipping_planet, shipping_address, payment_method, total, shipping_cost } = req.body;

    // Start transaction
    const createOrderStmt = db.prepare(`
      INSERT INTO orders (user_id, total, shipping_cost, shipping_planet, shipping_address, payment_method, tracking_number, status)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const createOrderItemStmt = db.prepare(`
      INSERT INTO order_items (order_id, product_id, quantity, price)
      VALUES (?, ?, ?, ?)
    `);

    const updateStockStmt = db.prepare(`
      UPDATE products
      SET stock_quantity = stock_quantity - ?
      WHERE id = ? AND stock_quantity >= ?
    `);

    const trackingNumber = generateTrackingNumber();

    const transaction = db.transaction(() => {
      // Create order
      const orderResult = createOrderStmt.run(
        userId,
        total,
        shipping_cost,
        shipping_planet,
        shipping_address,
        payment_method,
        trackingNumber,
        'processing'
      );

      const orderId = orderResult.lastInsertRowid as number;

      // Create order items and update stock
      for (const item of items) {
        createOrderItemStmt.run(orderId, item.product_id, item.quantity, item.price);
        updateStockStmt.run(item.quantity, item.product_id, item.quantity);
      }

      return orderId;
    });

    const orderId = transaction();

    res.status(201).json({
      success: true,
      orderId,
      trackingNumber
    });
  } catch (error) {
    console.error('Create order error:', error);
    res.status(500).json({ error: 'Failed to create order' });
  }
};

export const getUserOrders = (req: Request, res: Response) => {
  try {
    const authReq = req as any;
    const userId = authReq.user?.userId;

    const orders = db.prepare(`
      SELECT * FROM orders
      WHERE user_id = ?
      ORDER BY created_at DESC
    `).all(userId) as Order[];

    // Get items for each order
    const ordersWithItems = orders.map(order => {
      const items = db.prepare(`
        SELECT oi.*, p.name, p.image_url
        FROM order_items oi
        JOIN products p ON oi.product_id = p.id
        WHERE oi.order_id = ?
      `).all(order.id) as any[];

      return {
        ...order,
        items
      };
    });

    res.json({ orders: ordersWithItems });
  } catch (error) {
    console.error('Get orders error:', error);
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
};

export const getOrderById = (req: Request, res: Response) => {
  try {
    const authReq = req as any;
    const userId = authReq.user?.userId;
    const { id } = req.params;

    const order = db.prepare('SELECT * FROM orders WHERE id = ? AND user_id = ?').get(id, userId) as Order | undefined;

    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    const items = db.prepare(`
      SELECT oi.*, p.name, p.image_url, p.manufacturer
      FROM order_items oi
      JOIN products p ON oi.product_id = p.id
      WHERE oi.order_id = ?
    `).all(id) as any[];

    res.json({
      order: {
        ...order,
        items
      }
    });
  } catch (error) {
    console.error('Get order error:', error);
    res.status(500).json({ error: 'Failed to fetch order' });
  }
};

export const getAllOrders = (_req: Request, res: Response) => {
  try {
    const orders = db.prepare(`
      SELECT o.*, u.name as customer_name, u.email as customer_email
      FROM orders o
      JOIN users u ON o.user_id = u.id
      ORDER BY o.created_at DESC
    `).all() as any[];

    res.json({ orders });
  } catch (error) {
    console.error('Get all orders error:', error);
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
};

export const updateOrderStatus = (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    db.prepare('UPDATE orders SET status = ? WHERE id = ?').run(status, id);

    res.json({ success: true, message: 'Order status updated' });
  } catch (error) {
    console.error('Update order status error:', error);
    res.status(500).json({ error: 'Failed to update order status' });
  }
};
