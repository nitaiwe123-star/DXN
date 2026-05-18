/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { GoogleGenAI } from "@google/genai";
import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";

dotenv.config();

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || "",
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.post("/api/ai/analyze", async (req, res) => {
    try {
      const { data, goal } = req.body;
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `You are an elite DXN business coach. Analyze this data: ${JSON.stringify(data)}. 
        Goal: ${goal}. 
        Provide a concise, professional analysis in Bengali. 
        Focus on consistency, invite trends, follow-up gaps, and growth opportunities. 
        Use a motivating yet serious tone.`,
      });

      res.json({ analysis: response.text });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Analysis failed" });
    }
  });

  app.post("/api/ai/content", async (req, res) => {
    try {
      const { type, topic } = req.body;
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Generate a high-end ${type} for DXN networking in Bengali. 
        Topic: ${topic}. 
        Make it catchy, professional, and includes relevant DXN business vibes.`,
      });

      res.json({ content: response.text });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Content generation failed" });
    }
  });

  // Vite middleware for development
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
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
