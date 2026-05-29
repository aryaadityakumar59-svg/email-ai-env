import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { env } from './config/env.js';
import { apiLimiter } from './middleware/rateLimit.js';
import { authRoutes } from './routes/authRoutes.js';
import { userRoutes } from './routes/userRoutes.js';
import { roomRoutes } from './routes/roomRoutes.js';
import { walletRoutes } from './routes/walletRoutes.js';
import { giftRoutes } from './routes/giftRoutes.js';
import { paymentRoutes } from './routes/paymentRoutes.js';
import { adminRoutes } from './routes/adminRoutes.js';
import { errorHandler, notFoundHandler } from './utils/errors.js';

export function createApp() {
  const app = express();
  app.use(helmet());
  app.use(cors({ origin: env.corsOrigins.length ? env.corsOrigins : true, credentials: true }));
  app.use(express.json({ limit: '1mb' }));
  app.use(morgan(env.nodeEnv === 'production' ? 'combined' : 'dev'));
  app.use(apiLimiter);
  app.get('/health', (req, res) => res.json({ ok: true, service: 'laddu-live-backend' }));
  app.use('/api/v1/auth', authRoutes);
  app.use('/api/v1/users', userRoutes);
  app.use('/api/v1/rooms', roomRoutes);
  app.use('/api/v1/wallet', walletRoutes);
  app.use('/api/v1/gifts', giftRoutes);
  app.use('/api/v1/payments', paymentRoutes);
  app.use('/api/v1/admin', adminRoutes);
  app.use(notFoundHandler);
  app.use(errorHandler);
  return app;
}
