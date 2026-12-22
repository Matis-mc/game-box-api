import express from 'express';
import authRoutes from './routes/auth.routes.js';
import gameRoutes from './routes/game.routes.js';
import errorMiddleware from './middlewares/error.middleware.js';
import cors from 'cors';

const app = express();

const allowedOrigins = [
  'http://localhost:5173',
  'http://localhost:3000',
  'https://game-box-eta-lovat.vercel.app/'
];

const corsOptions = {
  origin: allowedOrigins,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  optionsSuccessStatus: 204,
};

app.use(cors(corsOptions));
app.use(express.json());
app.use('/api/auth', authRoutes);
app.use('/api/games', gameRoutes);
app.use(errorMiddleware);

export default app;
