
import { GoogleGenAI, Type } from "@google/genai";
import { Habit } from "../types";

export const parseHabitsFromGoal = async (
  category: string,
  goal: string,
  timeline: string,
  rawHabits: string
): Promise<Omit<Habit, 'goalId'>[]> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const prompt = `
    Transform the following vague goal and raw habit list into 3 specific, actionable daily habits.
    Category: ${category}
    Goal: ${goal}
    Timeline: ${timeline}
    User's Raw Habits: ${rawHabits}

    Requirements:
    - Return exactly 3 habits.
    - Each habit must be specific (e.g., 'Walk for 30 mins' instead of 'Exercise').
    - Consolidate duplicates.
    - Make them achievable for the given timeline.
    - Set the frequency as "Daily".
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING },
              description: { type: Type.STRING },
              // Added frequency to schema to match Omit<Habit, 'goalId'>
              frequency: { type: Type.STRING }
            },
            required: ["name", "description", "frequency"]
          }
        }
      }
    });

    const parsed = JSON.parse(response.text || "[]");
    return parsed.map((h: any, index: number) => ({
      ...h,
      id: `habit-${category}-${Date.now()}-${index}`,
      categoryId: category
    }));
  } catch (error) {
    console.error("AI Habit Parsing Error:", error);
    // Added missing 'frequency' property to fix type errors on lines 55-57
    return [
      { id: `fb-${category}-1`, name: "Daily Reflection", description: "Review progress for 5 mins", categoryId: category, frequency: "Daily" },
      { id: `fb-${category}-2`, name: "Consistency Check", description: "Log habits today", categoryId: category, frequency: "Daily" },
      { id: `fb-${category}-3`, name: "Growth Action", description: "One small step towards goal", categoryId: category, frequency: "Daily" },
    ];
  }
};

export const getCoachResponse = async (
  history: { role: 'user' | 'model', parts: { text: string }[] }[],
  userMessage: string,
  stats: string
): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  try {
    const chat = ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: `You are a high-performance Life Coach. You motivate the user based on their current progress: ${stats}. Be concise, inspiring, and firm. Keep responses under 3 sentences.`,
      },
    });
    const response = await chat.sendMessage({ message: userMessage });
    return response.text || "Keep pushing forward! You are doing great.";
  } catch (error) {
    return "I'm here to support you. Let's get those habits checked off!";
  }
};

export const generateWelcomeEmail = async (userName: string, email: string): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Write a short, high-energy welcome email to ${userName} (${email}) for joining PlanAI - the AI Life Planner. Focus on focus areas and AI habit generation. Keep it under 100 words.`
    });
    return response.text || `Welcome to PlanAI, ${userName}!`;
  } catch (error) {
    return `Welcome to PlanAI, ${userName}! Your journey starts now.`;
  }
};
