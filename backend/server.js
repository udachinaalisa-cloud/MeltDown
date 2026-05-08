
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();

const PORT = process.env.PORT || 3000;
const MODEL = process.env.OPENAI_MODEL || "gpt-4o-mini";

// Basic validation for key presence (for friendlier errors)
if (!process.env.OPENAI_API_KEY) {
  console.warn("[WARN] OPENAI_API_KEY is not set. Set it in backend/.env");
}

const app = express();
app.use(cors());
app.use(express.json());

// Health check
app.get("/api/hello", (req, res) => {
  res.json({ message: "Hello from API 👋" });
});

// Minimal logger
app.use((req, _res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

// Generate meme text route
app.post("/api/generate", async (req, res) => {
  try {
    const { prompt, tone = "funny" } = req.body || {};
    if (!prompt) {
      return res.status(400).json({ error: "Missing 'prompt' in body" });
    }

    const response = await openai.chat.completions.create({
      model: MODEL,
      messages: [
        { role: "system", content: "You are a witty meme writer. Keep outputs short (max 1-2 lines)." },
        { role: "user", content: `Tone: ${tone}. Create a short meme line about: ${prompt}` }
      ]
    });

    const text = response?.choices?.[0]?.message?.content?.trim() || "";
    res.json({ text });
  } catch (err) {
    console.error("OpenAI error:", err?.response?.data || err?.message || err);
    res.status(500).json({ error: "Generation failed. Check server logs." });
  }
});

app.listen(PORT, () => {
  console.log(`✅ API listening on http://localhost:${PORT}`);
});



