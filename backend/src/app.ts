import cookieParser from 'cookie-parser';
import cors from 'cors';
import express from 'express';
import helmet from 'helmet';

import { errorHandler } from '@/shared/middleware/errorHandler.js';

import { env } from './config/env.js';
import createRoutes from './routes/index.js';

const app = express();
const allowedClientOrigin = env.CLIENT_URL || 'http://localhost:5173';

app.use(helmet());
app.use(
  cors({
    origin: allowedClientOrigin,
    credentials: true,
  })
);
app.use(cookieParser());
app.use(express.json({ limit: '10kb' }));
app.use(
  express.static('public', {
    setHeaders: (res) => {
      res.setHeader('Cache-Control', 'public, max-age=3600');
    },
  })
);

app.use(createRoutes(allowedClientOrigin));
app.use(errorHandler);

export default app;
