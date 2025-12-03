import { GoogleGenAI, Type, Schema } from "@google/genai";
import { CharacterData } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const characterSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    character: { type: Type.STRING, description: "The Chinese character itself." },
    pinyin: { type: Type.STRING, description: "Pinyin with tone marks." },
    definition: { type: Type.STRING, description: "Comprehensive English definition." },
    radical: { type: Type.STRING, description: "The radical of the character (e.g., '氵 (water)')." },
    strokeCount: { type: Type.INTEGER, description: "Total number of strokes." },
    etymology: { type: Type.STRING, description: "Brief etymology or mnemonic for the character." },
    examples: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          sentence: { type: Type.STRING, description: "Example sentence in Chinese." },
          pinyin: { type: Type.STRING, description: "Pinyin for the sentence." },
          meaning: { type: Type.STRING, description: "English translation of the sentence." },
        },
        required: ["sentence", "pinyin", "meaning"],
      },
    },
  },
  required: ["character", "pinyin", "definition", "radical", "strokeCount", "etymology", "examples"],
};

export const fetchCharacterData = async (char: string): Promise<CharacterData> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Provide detailed dictionary information for the Chinese character: ${char}. Ensure the response is accurate for teaching Chinese as a foreign language.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: characterSchema,
        systemInstruction: "You are an expert Chinese linguistics professor. Provide accurate, educational data for Chinese characters.",
      },
    });

    if (response.text) {
      return JSON.parse(response.text) as CharacterData;
    }
    throw new Error("Empty response from AI");
  } catch (error) {
    console.error("Error fetching character data:", error);
    // Fallback data in case of API failure to prevent app crash
    return {
      character: char,
      pinyin: "Unknown",
      definition: "Could not retrieve definition. Please check API key or internet connection.",
      radical: "?",
      strokeCount: 0,
      etymology: "Data unavailable.",
      examples: [],
    };
  }
};
