
import { GoogleGenAI } from "@google/genai";
import { ChatMessage } from "../types";

// Always initialize the SDK using the process.env.API_KEY directly
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getAIResponse = async (history: ChatMessage[], userMessage: string) => {
  const chat = ai.chats.create({
    model: 'gemini-3-flash-preview',
    config: {
      systemInstruction: `You are an expert HVAC (Heating, Ventilation, and Air Conditioning) assistant for ArcticEdge Solutions. 
      Your goal is to help customers troubleshoot basic AC issues and encourage them to book a professional service if the issue sounds complex.
      Be professional, helpful, and concise. 
      If a user asks about pricing, mention that we offer free quotes after an initial inspection.
      ArcticEdge offers: AC Installation, Repair, Maintenance, and Emergency 24/7 services.`,
    },
  });

  // sendMessage accepts a message parameter object
  const response = await chat.sendMessage({ message: userMessage });
  // The response content is retrieved via the .text property
  return response.text;
};