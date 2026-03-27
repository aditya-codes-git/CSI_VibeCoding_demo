import { GoogleGenerativeAI } from '@google/generative-ai';

const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

if (!apiKey || apiKey === 'your_gemini_api_key') {
  console.warn('Gemini API key is missing or default! Please check your .env file.');
}

const genAI = new GoogleGenerativeAI(apiKey || 'placeholder');

export const generateExcuse = async (userInput, mode, previousExcuses = []) => {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

    const previousContext = previousExcuses.length > 0
      ? `\nPrevious excuses you've already given (DO NOT REPEAT THESE):\n${previousExcuses.map(ex => `- ${ex}`).join('\n')}`
      : '';

    const masterPrompt = `
You are an expert Excuse Generator AI. Your task is to generate ONE single, short (<20 words), natural-sounding excuse for a specific situation.

Situation: "${userInput}"
Mode/Tone: ${mode}

Instructions:
- The excuse must strictly match the "${mode}" tone.
- Keep it under 20 words.
- Make it sound natural and believable (unless the tone implies otherwise, like "Overdramatic").
- Do NOT include any intro or outro text. Just the excuse itself.${previousContext}
`;

    const result = await model.generateContent(masterPrompt);
    const text = result.response.text();

    return text.trim();
  } catch (error) {
    console.error('Error generating excuse with Gemini:', error);
    throw new Error('Failed to generate excuse. Please try again.');
  }
};
