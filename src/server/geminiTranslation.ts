import { GoogleGenAI, Type } from '@google/genai';
import { getLanguageByCode } from '../utils/languages.ts';

export async function translateAstrologicalText(text: string, targetLanguageCode: string): Promise<string> {
  if (!text || targetLanguageCode === 'en') return text;

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return text; // Fallback if API key not configured
  }

  const lang = getLanguageByCode(targetLanguageCode);
  const ai = new GoogleGenAI({ apiKey });

  const prompt = `Translate the following Vedic astrology text accurately into ${lang.name} (${lang.nativeName}). 
Strictly preserve sacred Jyotish terminology (such as Lagna, Navamsha, Vimshottari Dasha, Tithi, Nakshatra, Ratna, Mantra) while translating explanations fluently and respectfully.

Text to translate:
"${text}"`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: prompt,
    });

    return response.text ? response.text.trim() : text;
  } catch (err) {
    console.error('Gemini translation error:', err);
    return text;
  }
}
