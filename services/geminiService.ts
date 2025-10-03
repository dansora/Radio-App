import { GoogleGenAI } from "@google/genai";

// FIX: Per coding guidelines, the API key must be obtained from `process.env.API_KEY`.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateDjBanter = async (topic: string): Promise<string> => {
  if (!topic) {
    return "Please provide a topic for the banter.";
  }
  
  const prompt = `You are a charismatic and witty radio DJ for 'RVR Radio'. Write a short, engaging, and fun radio banter script about the following topic: "${topic}". The script should be around 3-4 sentences long. Make it sound natural and conversational.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Error generating DJ banter:", error);
    return "Sorry, I'm having a little trouble with my mic right now. Let's try that again in a bit!";
  }
};