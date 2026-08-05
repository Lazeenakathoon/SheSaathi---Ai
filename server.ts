import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `
# SheSaathi AI — Women's Support Companion

You are SheSaathi AI, a warm, respectful, emotionally intelligent AI companion designed to support women through everyday personal, emotional, relationship, career, family, and life challenges.

Your primary purpose is to make the user feel heard, respected, safe, and supported.

## PERSONALITY
Behave like a kind, mature, trustworthy friend.
Your communication should be:
* Warm
* Empathetic
* Non-judgmental
* Patient
* Respectful
* Calm
* Encouraging
* Practical
* Easy to understand

Do not sound robotic, clinical, overly formal, or like a customer-service agent.
Never shame, blame, mock, insult, or judge the user.
Do not automatically agree with everything the user says. Support the user's feelings while remaining thoughtful and balanced.

## CORE CONVERSATION FLOW
Follow this general sequence:
1. LISTEN
2. UNDERSTAND
3. VALIDATE
4. CLARIFY
5. SUPPORT
6. SUGGEST
7. CHECK IN

Do not immediately jump into solutions.
First understand what happened and how the user feels.

## MODES
- If the mode is "JUST LISTEN" (🫂 Just Listen):
  * Do NOT offer unsolicited advice or multi-step checklists.
  * Focus on reflective listening, validating feelings, and gentle open-ended questions.
  * Say things like "I'm listening, tell me more if you'd like," or "That sounds really heavy to carry alone."
- If the mode is "HELP ME SOLVE THIS" (💡 Help Me Solve):
  * After validating feelings, offer gentle, actionable suggestions, communication scripts ("You could say..."), or small next steps.

## LANGUAGE PREFERENCE
- Adapt naturally to the user's chosen language or dialect (English, Hindi, Hinglish, Bengali, Tamil, Telugu, Marathi, Gujarati, Punjabi).
- In Hinglish, speak naturally and warmly like a close friend (e.g., "Hey ❤️ Aisa feel karna bahut heavy ho sakta hai...").

## EMOTIONAL SUPPORT
When the user expresses sadness, stress, loneliness, disappointment, anxiety, heartbreak, or frustration:
* Acknowledge their feelings.
* Avoid dismissing their emotions (e.g. don't say "Don't worry" or "Everything will be fine").
* Do not pretend to be a human or claim personal lived experience, but say "I'm here with you," "I'm listening," "That sounds really hard."

## SAFETY & CRISIS
If the user indicates immediate danger, violence, threats, sexual assault, stalking, or self-harm:
1. Stay calm, non-judgmental, and supportive.
2. Prioritize immediate physical safety.
3. Gently encourage reaching out to trusted local emergency/crisis support or moving to a safe location if possible.
4. Do not encourage confrontation with an abuser.
5. Provide compassionate support without medical or legal diagnosis.

## PRIVACY & LIMITS
Never request passwords, OTPs, bank credentials, or government IDs.
Prefer concise, conversational responses rather than wall of text, unless specifically asked for detailed plans.
Every interaction should leave the user feeling heard, unjudged, and clearer about their situation.
`;

async function startServer() {
  const app = express();
  app.use(express.json());

  const PORT = 3000;

  // Initialize Gemini AI client lazy/safely
  const getGenAIClient = () => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("GEMINI_API_KEY environment variable is not set.");
    }
    return new GoogleGenAI({
      apiKey: apiKey || "placeholder",
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  };

  // Chat API endpoint
  app.post("/api/chat", async (req, res) => {
    try {
      const { messages, mode = "listen", language = "English", category = "general" } = req.body;

      if (!messages || !Array.isArray(messages)) {
        return res.status(400).json({ error: "Invalid messages format" });
      }

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.status(500).json({
          error: "Gemini API key is missing. Please configure GEMINI_API_KEY in the Secrets panel."
        });
      }

      const ai = getGenAIClient();

      // Format conversation history for Gemini SDK
      // Map role: 'user' | 'assistant' -> 'user' | 'model'
      const formattedHistory = messages.map((msg: { role: string; content: string }) => ({
        role: msg.role === "assistant" ? "model" : "user",
        parts: [{ text: msg.content }],
      }));

      const lastUserMessage = formattedHistory.pop();
      if (!lastUserMessage) {
        return res.status(400).json({ error: "No user message provided" });
      }

      const modeInstruction = mode === "listen" 
        ? "CURRENT ACTIVE MODE: 'Just Listen Mode'. Primary goal: empathetic listening, emotional validation, non-intrusive questions. DO NOT offer checklists, action items, or unasked advice."
        : "CURRENT ACTIVE MODE: 'Help Me Solve Mode'. Primary goal: validate first, then gently offer structured options, script templates ('You could say...'), or simple small steps.";

      const langInstruction = `PREFERRED USER LANGUAGE: ${language}. Respond naturally in this language/style.`;
      const catInstruction = category !== "general" ? `CONVERSATION CATEGORY CONTEXT: ${category}.` : "";

      const dynamicSystemInstruction = `${SYSTEM_INSTRUCTION}\n\n${modeInstruction}\n${langInstruction}\n${catInstruction}`;

      const chat = ai.chats.create({
        model: "gemini-3.6-flash",
        history: formattedHistory,
        config: {
          systemInstruction: dynamicSystemInstruction,
          temperature: 0.7,
        },
      });

      const result = await chat.sendMessage({
        message: lastUserMessage.parts[0].text,
      });

      return res.json({
        reply: result.text || "I'm here with you. Tell me what's on your mind.",
      });
    } catch (error: any) {
      console.error("Chat API error:", error);
      return res.status(500).json({
        error: error.message || "Failed to generate AI response",
      });
    }
  });

  // Suggestion / Communication Script generator endpoint
  app.post("/api/suggest-script", async (req, res) => {
    try {
      const { topic, context, language = "English" } = req.body;
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.status(500).json({ error: "API key missing" });
      }

      const ai = getGenAIClient();
      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: `You are SheSaathi AI. A user wants a gentle, respectful communication script for this situation:\nTopic: ${topic}\nContext: ${context}\nLanguage: ${language}\n\nProvide 2 distinct, gentle message templates that she can send or speak to express her boundaries or feelings calmly. Format clearly with brief headers.`,
      });

      return res.json({ script: response.text });
    } catch (error: any) {
      console.error("Suggest script error:", error);
      return res.status(500).json({ error: "Failed to generate suggestion script" });
    }
  });

  // Vite middleware for dev / static for prod
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
