const { GoogleGenAI } = require('@google/genai');
require('dotenv').config();

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

// small helper
const sleep = (ms) => new Promise((res) => setTimeout(res, ms));

async function generateContent(prompt) {
  const model = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
  const maxRetries = Number(process.env.GEMINI_MAX_RETRIES || 5);
  const baseBackoff = Number(process.env.GEMINI_BACKOFF_MS || 500); // ms

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      const response = await ai.models.generateContent({
        model,
        contents: [
          {
            role: 'user',
            parts: [{ text: prompt }],
          },
        ],
      });

      // parse response safely
      const text =
        response?.candidates?.[0]?.content?.parts?.[0]?.text ||
        response?.text ||
        '⚠️ No text returned.';

      console.log('✅ Gemini API response (length:', (text || '').length, ')');
      return text;
    } catch (error) {
      // determine if transient (503 / overloaded / UNAVAILABLE)
      const statusCode = error?.error?.code || error?.statusCode || error?.status;
      const message = error?.message || JSON.stringify(error);
      const isTransient =
        statusCode === 503 ||
        /overload|unavailable|temporar/i.test(message) ||
        message?.toLowerCase?.().includes('model is overloaded');

      console.error(`❌ Gemini API error (attempt ${attempt}):`, message);

      if (!isTransient || attempt === maxRetries) {
        // final failure -> fallback
        const fallback = process.env.GEMINI_FALLBACK_TEXT;
        if (fallback) {
          console.warn('⚠️ Using fallback text due to Gemini failures');
          return fallback;
        }
        // return helpful message for client
        return 'Error while generating content. The model is temporarily unavailable — please try again later.';
      }

      // exponential backoff with jitter
      const backoff = Math.floor(baseBackoff * Math.pow(2, attempt - 1));
      const jitter = Math.floor(Math.random() * baseBackoff);
      const delay = backoff + jitter;
      console.log(`Retrying Gemini request in ${delay}ms (attempt ${attempt + 1}/${maxRetries})`);
      await sleep(delay);
    }
  }

  // should not reach here, but return a safe message
  return 'Error while generating content.';
}

module.exports = generateContent;
