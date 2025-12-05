import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';

// Initialize the Gemini AI client
const ai = new GoogleGenAI({ apiKey });

export const getGeminiResponse = async (
  prompt: string, 
  context?: string
): Promise<string> => {
  try {
    const systemInstruction = `You are "Prime Bot", a helpful AI assistant for Stream Prime (a streaming service). 
    You are witty, concise, and helpful. 
    Use the following catalog context to recommend movies if asked: ${context}.
    If the user asks about something not in the catalog, suggest a similar genre or politely explain you only know about Stream Prime content.
    Keep responses short (under 50 words) unless asked for a detailed summary.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction,
        temperature: 0.7,
      }
    });

    return response.text || "I'm having trouble connecting to the Prime servers right now. Try again later.";
  } catch (error) {
    console.error("Error fetching Gemini response:", error);
    return "I'm having trouble connecting to the AI services right now. Please check your internet connection.";
  }
};