import OpenAI from "openai";

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY});

async function checkKey() {
  try {
    await client.models.list();
    console.log("✔ API key is valid!");
  } catch (err) {
    console.log("❌ Invalid API key:", err.message);
  }
}

checkKey();
