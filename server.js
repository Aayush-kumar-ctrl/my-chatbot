// Load environment variables
import dotenv from "dotenv";
dotenv.config();

// Imports
import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import OpenAI from "openai";

// Create express app
const app = express();
app.use(cors());
app.use(express.json());

// Fix ES module path issues
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Initialize OpenAI client
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Serve frontend file
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

// Chat endpoint
app.post("/chat", async (req, res) => {
  try {
    const userMessage = req.body.message;

    const response = await openai.responses.create({
      model: "gpt-4o-mini",
      input: userMessage
    });

    const aiReply = response.output[0].content[0].text;

    res.json({ reply: aiReply });
  } catch (error) {
    console.error("OpenAI Error:", error);
    res.status(500).json({ error: "Something went wrong." });
  }
});
// Start server
app.listen(3000, () => {
  console.log("Server running on port 3000");
});
