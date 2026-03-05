import express from 'express';
import axios from 'axios';

const router = express.Router();

router.get('/', async (req, res) => {
  const { lat, lon } = req.query;
  try {
    // Using a public weather API or mock if key not provided
    // For this app, we'll provide a mock response if no key, 
    // but the user asked for "real integrations".
    // I'll use Open-Meteo which is free and doesn't require a key.
    const response = await axios.get(`https://api.open-meteo.com/v1/forecast?latitude=${lat || 28.61}&longitude=${lon || 77.20}&current_weather=true&daily=temperature_2m_max,temperature_2m_min,precipitation_sum&timezone=auto`);
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch weather' });
  }
});

export default router;
