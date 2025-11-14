import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import dotenv from 'dotenv';
import { createServer } from 'http';
import { initializeDatabase } from './config/database';
import { initializeWebSocket, startInventorySimulation } from './websocket/inventory.ws';

// Routes
import authRoutes from './routes/auth.routes';
import productRoutes from './routes/product.routes';
import reviewRoutes from './routes/review.routes';
import orderRoutes from './routes/order.routes';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(helmet());
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true
}));
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Initialize database
initializeDatabase();

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/reviews', reviewRoutes);
app.use('/api/orders', orderRoutes);

// Health check
app.get('/health', (_req, res) => {
  res.json({ status: 'ok', message: 'Galactic Marketplace API is running' });
});

// Error handling
app.use((err: any, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error('Error:', err);
  res.status(err.status || 500).json({
    error: err.message || 'Internal server error'
  });
});

// Create HTTP server
const server = createServer(app);

// Initialize WebSocket
initializeWebSocket(server);

// Start inventory simulation
startInventorySimulation();

// Start server
server.listen(PORT, () => {
  console.log(`
╔═══════════════════════════════════════════════╗
║                                               ║
║   🚀 Galactic Marketplace API                ║
║                                               ║
║   Server: http://localhost:${PORT}            ║
║   WebSocket: ws://localhost:${PORT}/ws/inventory  ║
║   Environment: ${process.env.NODE_ENV || 'development'}                 ║
║                                               ║
╚═══════════════════════════════════════════════╝
  `);
});

export default app;
