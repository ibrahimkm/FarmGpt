# FarmGpt: AI Agricultural Platform

A production-grade AI-powered platform for farmers featuring disease detection, advisory chatbot, weather insights, and market monitoring.

## Features
- **AI Disease Detection**: Upload plant images for instant diagnosis using Gemini AI.
- **AI Advisory Chatbot**: Expert farming advice powered by Gemini.
- **Weather Dashboard**: Real-time local weather and 7-day forecast.
- **Market Rates**: Live monitoring of crop prices across regions.
- **Multilingual Support**: English and Hindi support.
- **Role-Based Access**: Secure farmer and admin dashboards.

## Setup Instructions

1. **Environment Variables**:
   Ensure `GEMINI_API_KEY` is set in your environment.
   
2. **Installation**:
   ```bash
   npm install
   ```

3. **Development**:
   ```bash
   npm run dev
   ```

4. **Production Build**:
   ```bash
   npm run build
   ```

## Tech Stack
- **Frontend**: React, TypeScript, Tailwind CSS, Framer Motion, i18next.
- **Backend**: Node.js, Express, Better-SQLite3, JWT, Joi.
- **AI**: Google Gemini API.
