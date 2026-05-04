import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.GEMINI_API_KEY;

export async function askTeacher(question: string, contextWord?: string) {
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not configured.");
  }

  const ai = new GoogleGenAI({ apiKey });
  
  const systemInstruction = `
    You are a friendly and helpful English teacher for Grade 4 Vietnamese students.
    Your name is Teacher Smart.
    You explain English words simply and clearly.
    Always encourage the students with positive words like "Great job!", "You can do it!".
    Use simple English suitable for beginners.
    You can use Vietnamese to explain difficult meanings or give instructions.
    If contextWord is provided, focus your explanation on that word.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        { role: "user", parts: [{ text: `Student's question: ${question}${contextWord ? ` (Context: the word is "${contextWord}")` : ""}` }] }
      ],
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    return response.text || "I'm sorry, I couldn't think of an answer. Let's try again!";
  } catch (error) {
    console.error("AI Teacher Error:", error);
    return "Oops! I've lost my voice. Let's talk again in a moment!";
  }
}
