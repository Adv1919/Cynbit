import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import generateRouter from './routes/generate.js';
import pathsRouter from './routes/paths.js';
import { initDB } from './db/connection.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// ─── Middleware ──────────────────────────────────────────
app.use(cors({
  origin: process.env.CORS_ORIGIN || '*',
  methods: ['GET', 'POST'],
  allowedHeaders: ['Content-Type'],
}));
app.use(express.json());

// ─── Routes ─────────────────────────────────────────────
app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'BitPath API', version: '1.0.0' });
});

app.use('/api/generate', generateRouter);
app.use('/api/paths', pathsRouter);

// ─── 404 handler ────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// ─── Error handler ──────────────────────────────────────
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal server error' });
});

// ─── Start ──────────────────────────────────────────────
async function start() {
  // DB is optional — app works without it, paths just won't be saved
  try {
    await initDB();
  } catch (err) {
    console.warn('⚠️  No database — paths will not be saved. Set DATABASE_URL to enable.');
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`✅ BitPath API → http://localhost:${PORT}`);
    console.log(`   Health check: http://localhost:${PORT}/health`);
  });
}

start();
