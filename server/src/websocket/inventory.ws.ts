import { WebSocketServer, WebSocket } from 'ws';
import { Server } from 'http';
import { db } from '../config/database';

let wss: WebSocketServer;
const clients = new Set<WebSocket>();

export function initializeWebSocket(server: Server) {
  wss = new WebSocketServer({ server, path: '/ws/inventory' });

  wss.on('connection', (ws: WebSocket) => {
    console.log('📡 New WebSocket client connected');
    clients.add(ws);

    // Send current inventory to new client
    const products = db.prepare('SELECT id, stock_quantity FROM products').all() as any[];
    ws.send(JSON.stringify({
      type: 'INVENTORY_SNAPSHOT',
      data: products.reduce((acc: any, p: any) => {
        acc[p.id] = p.stock_quantity;
        return acc;
      }, {})
    }));

    ws.on('close', () => {
      console.log('📡 WebSocket client disconnected');
      clients.delete(ws);
    });

    ws.on('error', (error) => {
      console.error('WebSocket error:', error);
      clients.delete(ws);
    });
  });

  console.log('✅ WebSocket server initialized');
}

export function broadcastInventoryUpdate(productId: number, stockQuantity: number) {
  const message = JSON.stringify({
    type: 'INVENTORY_UPDATE',
    data: {
      productId,
      stockQuantity
    }
  });

  clients.forEach(client => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(message);
    }
  });
}

// Simulate random inventory changes for demo purposes
export function startInventorySimulation() {
  setInterval(() => {
    const products = db.prepare('SELECT id, stock_quantity FROM products').all() as any[];

    if (products.length > 0) {
      // Randomly select a product
      const randomProduct = products[Math.floor(Math.random() * products.length)];

      // Random change between -5 and +5
      const change = Math.floor(Math.random() * 11) - 5;
      const newStock = Math.max(0, randomProduct.stock_quantity + change);

      // Update database
      db.prepare('UPDATE products SET stock_quantity = ? WHERE id = ?').run(newStock, randomProduct.id);

      // Broadcast update
      broadcastInventoryUpdate(randomProduct.id, newStock);
    }
  }, 10000); // Every 10 seconds
}
