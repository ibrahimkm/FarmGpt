import { GoogleGenAI } from "@google/genai";
import db from '../db.js';

const getAI = () => {
  const key = process.env.GEMINI_API_KEY;
  if (!key || key === 'MY_GEMINI_API_KEY') {
    throw new Error('GEMINI_API_KEY is missing or invalid');
  }
  return new GoogleGenAI({ apiKey: key });
};

export const detectDisease = async (req, res) => {
  try {
    const ai = getAI();
    const { image } = req.body; // base64 image
    if (!image) return res.status(400).json({ error: 'Image is required' });

    const prompt = "Analyze this agricultural plant image. Identify any diseases, pests, or nutrient deficiencies. Provide a diagnosis and specific, actionable organic and chemical treatment recommendations for a farmer. Format the response clearly.";
    
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: {
        parts: [
          { text: prompt },
          {
            inlineData: {
              data: image.split(',')[1] || image,
              mimeType: "image/jpeg"
            }
          }
        ]
      }
    });

    const diagnosis = response.text;
    
    // Log to DB
    const insert = db.prepare('INSERT INTO disease_logs (user_id, diagnosis) VALUES (?, ?)');
    insert.run(req.user.id, diagnosis);

    res.json({ diagnosis });
  } catch (error) {
    console.error('AI Error:', error);
    res.status(500).json({ error: error instanceof Error ? error.message : 'AI analysis failed' });
  }
};

export const chatAdvisory = async (req, res) => {
  try {
    const ai = getAI();
    const { message, history } = req.body;
    
    const contents = history ? [...history, { role: 'user', parts: [{ text: message }] }] : [{ role: 'user', parts: [{ text: message }] }];

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents,
      config: {
        systemInstruction: "You are an expert agricultural advisor. Provide practical, scientific, and sustainable farming advice. Help farmers with crop selection, soil health, irrigation, and pest management. Keep answers concise and helpful."
      }
    });

    res.json({ response: response.text });
  } catch (error) {
    console.error('Chat Error:', error);
    res.status(500).json({ error: error instanceof Error ? error.message : 'Chatbot failed' });
  }
};
