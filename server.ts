import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

// Initialize the Gemini client securely on the server-side
const apiKey = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;

if (apiKey) {
  ai = new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });
} else {
  console.warn("GEMINI_API_KEY is not defined in environment variables. AI features will fallback to helpful static answers.");
}

app.use(express.json());

// API route: AI Health Assistant symptom check & report explain
app.post("/api/gemini/analyze", async (req, res) => {
  const { prompt, type, additionalContext } = req.body;

  if (!prompt) {
    return res.status(400).json({ error: "Prompt is required" });
  }

  if (!ai) {
    // Elegant fallback mock if API key is not configured in secrets yet
    return res.json({
      text: `### ⚠️ HealthDoor AI Assistant (Offline Mode)
Your symptoms have been logged. Since the Gemini API is currently initializing, here is a general guide:

1. **Symptom Profile**: "${prompt}"
2. **Analysis**: Common health conditions corresponding to these descriptions often involve physical fatigue or mild irritation.
3. **Specialist Recommendation**: We advise booking a consultation with a **General Physician (GP)** for a detailed evaluation.
4. **Actionable Step**: Keep hydrated, rest, and log your blood pressure or temperature in the **Health Monitoring** tab.

*Disclaimer: This is a static fallback response. Always consult a certified healthcare professional before making any medical decisions. If this is an emergency, press the SOS button immediately.*`
    });
  }

  try {
    let systemInstruction = "You are the advanced server-side AI Health Assistant of the HealthDoor healthcare mobile app. Your target audience includes chronic care patients, young parents, and elderly users. Speak with deep compassion, simple and jargon-free language, absolute clarity, and reassurance. Your purpose is to: \n" +
      "1. Analyze symptoms and suggest the most appropriate specialist type (e.g., Cardiologist, Dermatologist, Orthopedist) with clear, step-by-step reasoning.\n" +
      "2. Explain medical report results (blood reports, prescriptions, X-rays) in highly accessible terms, highlighting what specific values (like hemoglobin, blood sugar, cholesterol) mean.\n" +
      "3. Answer general health-education questions (e.g., diet tips for diabetes, home remedies for minor acidity).\n" +
      "4. Recommend follow-up queries or relevant HealthDoor quick actions (such as booking a Nurse home visit for wound dressing or checking local pharmacy availability).\n\n" +
      "CRITICAL DISCLAIMERS & RULES:\n" +
      "- You are NOT a replacement for professional clinical diagnosis. You must explicitly state this at the top or bottom of every response.\n" +
      "- If user reports emergency symptoms (e.g., chest pain, sudden numbness, severe breathlessness, severe bleeding), you must instruct them in bold red letters to press the Emergency SOS button immediately or call an ambulance.";

    if (type === "explain_report") {
      systemInstruction += "\nFocus heavily on explaining clinical terms simply. Break down numbers, percentages, or medical codes in friendly, reassuring sentences. Reassure the user that small fluctuations are normal and only a physician can provide a definitive interpretation.";
    }

    const contents = additionalContext 
      ? `User query: ${prompt}\n\nAdditional user context provided: ${JSON.stringify(additionalContext)}` 
      : prompt;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.3,
      }
    });

    res.json({ text: response.text });
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    res.status(500).json({ 
      error: "Error processing your request through the AI engine.",
      details: error.message 
    });
  }
});

// Configure Vite middleware or static files depending on environment
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    console.log("Starting server in DEVELOPMENT mode with Vite Middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Starting server in PRODUCTION mode...");
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`HealthDoor Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
