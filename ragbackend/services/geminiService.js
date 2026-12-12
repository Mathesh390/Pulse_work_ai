import "dotenv/config"
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

export const createEmbedding = async (text, taskType = "RETRIEVAL_DOCUMENT") => {
  try {
    const response = await ai.models.embedContent({
      model: "gemini-embedding-001",
      contents: text,
      config: { taskType },
    });
    return response.embeddings[0].values;
  } catch (error) {
    console.error("Embedding error:", error);
    throw error;
  }
};

export const generateAnswer = async (question, context) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: `Answer using only the following document information.
Document:${context}
Question:${question}
If answer is not avaiable say "Answer isn't available in the given document"`,
    });
    return response.text;
  } catch (error) {
    console.error("Generate answer error:", error);
    throw error;
  }
};