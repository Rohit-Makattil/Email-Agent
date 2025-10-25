import dotenv from "dotenv";
import { GoogleGenerativeAI } from "@google/generative-ai";

dotenv.config();

async function testGemini() {
  try {
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    const prompt = "Say hello from Gemini if the API key works.";
    const result = await model.generateContent(prompt);

    console.log("✅ Gemini API Response:");
    console.log(result.response.text());
  } catch (error) {
    console.error("❌ Gemini API Test Failed:", error.message);
  }
}

testGemini();
