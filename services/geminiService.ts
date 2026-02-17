
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function getAcademicRecommendations(field: string, level: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Generate 3 trending research topics and 2 academic growth tips for a ${level} student studying ${field}.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            trendingTopics: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            growthTips: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          },
          required: ["trendingTopics", "growthTips"]
        }
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Error fetching recommendations:", error);
    return {
      trendingTopics: ["Academic Networking", "Interdisciplinary Research", "Scientific Communication"],
      growthTips: ["Start a research journal", "Reach out to peer researchers"]
    };
  }
}
