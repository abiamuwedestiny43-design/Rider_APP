import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = process.env.EXPO_PUBLIC_GEMINI_API_KEY || "YOUR_GEMINI_API_KEY";
const genAI = new GoogleGenerativeAI(API_KEY);

export async function getDestinationFromAI(userInput: string) {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const prompt = `You are a travel assistant for a ride-sharing app. 
    The user says: "${userInput}". 
    Extract a specific searchable place or category for Google Maps in Nigeria. 
    Return ONLY JSON: { "searchTerm": "string", "reason": "string" }`;

    const result = await model.generateContent(prompt);
    let text = result.response.text().trim();
    if (text.startsWith("\`\`\`json")) {
        text = text.substring(7);
    }
    if (text.endsWith("\`\`\`")) {
        text = text.slice(0, -3);
    }
    
    const response = JSON.parse(text);
    return response; 
  } catch (error) {
    console.error("Gemini AI Error:", error);
    return null;
  }
}
