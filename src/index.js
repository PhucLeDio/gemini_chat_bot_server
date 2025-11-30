import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenerativeAI } from "@google/generative-ai";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

if (!process.env.GEMINI_API_KEY) {
  console.warn("⚠️ GEMINI_API_KEY is missing!");
}

// Initialize client
const ai = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.post("/chat", async (req, res) => {
  try {
    const { message, model = "gemini-2.5-flash" } = req.body;

    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    const genModel = ai.getGenerativeModel({ model });

    const result = await genModel.generateContent(message);

    res.json({
      success: true,
      response: result.response.text(),
    });

  } catch (error) {
    console.error("Error generating content:", error);
    res.status(500).json({ error: error.message });
  }
});

app.post("/chat/history", async (req, res) => {
  try {
    const { messages, model = "gemini-2.5-flash" } = req.body;

    if (!messages || messages.length === 0) {
      return res.status(400).json({ error: "Messages array required" });
    }

    const genModel = ai.getGenerativeModel({ model });

    const result = await genModel.generateContent({
      contents: messages.map(m => ({
        role: m.role,
        parts: [{ text: m.content }]
      }))
    });

    res.json({
      success: true,
      response: result.response.text(),
    });

  } catch (error) {
    console.error("Error generating content:", error);
    res.status(500).json({ error: error.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
