import express from 'express';
import db from '../db.js';

const router = express.Router();

router.get('/', (req, res) => {
  try {
    const prices = db.prepare('SELECT * FROM market_prices ORDER BY updated_at DESC').all();
    res.json(prices);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch market prices' });
  }
});

export default router;
