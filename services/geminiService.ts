
import { GoogleGenAI, Type } from "@google/genai";
import type { ChatMessage } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const generationConfig = {
  temperature: 0.7,
  topP: 0.95,
  topK: 64,
};

const workoutPlanSchema = {
  type: Type.OBJECT,
  properties: {
    title: { type: Type.STRING, description: "A catchy title for the workout plan." },
    description: { type: Type.STRING, description: "A brief, motivating description of the plan." },
    schedule: {
      type: Type.ARRAY,
      description: "An array of daily workout routines for a week.",
      items: {
        type: Type.OBJECT,
        properties: {
          day: { type: Type.INTEGER, description: "The day number of the week (1-7)." },
          focus: { type: Type.STRING, description: "The main focus for the day (e.g., 'Chest & Triceps', 'Leg Day', 'Rest')." },
          exercises: {
            type: Type.ARRAY,
            description: "A list of exercises for the day. If it's a rest day, this should be an empty array.",
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                sets: { type: Type.STRING, description: "Number of sets, e.g., '3-4'." },
                reps: { type: Type.STRING, description: "Number of repetitions, e.g., '8-12'." },
                rest: { type: Type.STRING, description: "Rest time between sets, e.g., '60-90 seconds'." },
              },
              required: ["name", "sets", "reps", "rest"],
            },
          },
        },
        required: ["day", "focus", "exercises"],
      },
    },
  },
  required: ["title", "description", "schedule"],
};

const mealPlanSchema = {
    type: Type.OBJECT,
    properties: {
        title: { type: Type.STRING, description: "A name for the meal plan." },
        summary: { type: Type.STRING, description: "A short summary of the meal plan's goals." },
        weekly_plan: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    day: { type: Type.STRING, description: "Day of the week (e.g., Monday)." },
                    meals: {
                        type: Type.OBJECT,
                        properties: {
                            breakfast: { type: Type.OBJECT, properties: { name: { type: Type.STRING }, description: { type: Type.STRING }, calories: { type: Type.INTEGER } }, required: ["name", "description", "calories"] },
                            lunch: { type: Type.OBJECT, properties: { name: { type: Type.STRING }, description: { type: Type.STRING }, calories: { type: Type.INTEGER } }, required: ["name", "description", "calories"] },
                            dinner: { type: Type.OBJECT, properties: { name: { type: Type.STRING }, description: { type: Type.STRING }, calories: { type: Type.INTEGER } }, required: ["name", "description", "calories"] },
                            snacks: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { name: { type: Type.STRING }, description: { type: Type.STRING }, calories: { type: Type.INTEGER } }, required: ["name", "description", "calories"] } }
                        },
                        required: ["breakfast", "lunch", "dinner", "snacks"]
                    },
                    total_calories: { type: Type.INTEGER }
                },
                required: ["day", "meals", "total_calories"]
            }
        }
    },
    required: ["title", "summary", "weekly_plan"]
};

const exerciseDetailSchema = {
    type: Type.OBJECT,
    properties: {
        name: { type: Type.STRING },
        description: { type: Type.STRING, description: "A detailed description of the exercise." },
        instructions: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Step-by-step instructions on how to perform the exercise correctly." },
        target_muscles: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Primary muscle groups targeted by this exercise." }
    },
    required: ["name", "description", "instructions", "target_muscles"]
};


export const generateWorkoutPlan = async (goal: string, level: string, days: string, equipment: string) => {
  const prompt = `Create a detailed 7-day workout plan for a user with the following profile:
    - Fitness Goal: ${goal}
    - Experience Level: ${level}
    - Days per week: ${days}
    - Available Equipment: ${equipment}
    
    The plan should be well-structured, balanced, and include at least one rest day. For workout days, provide specific exercises with sets, reps, and rest times. Ensure the response strictly follows the provided JSON schema.`;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
    config: {
      ...generationConfig,
      responseMimeType: "application/json",
      responseSchema: workoutPlanSchema,
    },
  });

  return JSON.parse(response.text);
};


export const generateMealPlan = async (preferences: string, goal: string, dailyCalories: string) => {
    const prompt = `Generate a 7-day meal plan based on these user requirements:
    - Dietary Preferences/Restrictions: ${preferences}
    - Primary Goal: ${goal}
    - Target Daily Calories: ${dailyCalories}

    Provide a diverse and balanced plan with breakfast, lunch, dinner, and snack options for each day. Calculate the approximate total calories for each day. The response must be in the specified JSON format.`;

    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
            ...generationConfig,
            responseMimeType: "application/json",
            responseSchema: mealPlanSchema
        },
    });
    
    return JSON.parse(response.text);
};


export const getExerciseDetails = async (exerciseName: string) => {
    const prompt = `Provide a detailed breakdown for the exercise: "${exerciseName}". 
    Include a clear description, step-by-step instructions for proper form, and list the primary target muscles. The response must be in the specified JSON format.`;
    
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
            ...generationConfig,
            responseMimeType: "application/json",
            responseSchema: exerciseDetailSchema
        },
    });

    return JSON.parse(response.text);
};

export const getChatResponse = async (history: ChatMessage[], newMessage: string) => {
  const chat = ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      ...generationConfig,
      systemInstruction: "You are FitBot, a knowledgeable and encouraging fitness assistant. Provide safe, helpful, and motivating advice. Do not give medical advice. Keep your answers concise and easy to understand.",
    },
    history: history.map(msg => ({
      role: msg.role,
      parts: [{ text: msg.text }]
    }))
  });

  const response = await chat.sendMessage({ message: newMessage });
  return response.text;
};
