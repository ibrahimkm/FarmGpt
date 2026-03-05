import express from 'express';
import { detectDisease, chatAdvisory } from '../controllers/aiController.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

router.post('/detect-disease', authenticateToken, detectDisease);
router.post('/chat', authenticateToken, chatAdvisory);

export default router;
