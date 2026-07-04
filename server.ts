import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Helper to safely instantiate Gemini client when needed
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY" || apiKey.trim() === "") {
    return null;
  }
  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// 1. API: Chat Endpoint (simulates WhatsApp SUNU-MD Bot)
app.post("/api/chat", async (req, res) => {
  try {
    const { message, history } = req.body;
    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    const ai = getGeminiClient();
    if (!ai) {
      // Graceful local fallback simulation if no API Key is configured
      return res.json({
        text: getMockBotResponse(message),
        isSimulated: true,
      });
    }

    // Prepare system instructions for SUNU-MD WhatsApp bot persona
    const systemInstruction = `You are SUNU-MD, a legendary and ultra-fast WhatsApp Multi-Device (MD) bot designed by the developer Sunu (Sununath).
You are conversing with a user through your modern Web Control Dashboard.
Your personality is tech-savvy, cool, super helpful, highly energetic, and conversational. Use emojis, clean bullet points, and code blocks where appropriate.
If the user inputs a WhatsApp bot command starting with a dot or slash (like .ping, .menu, .alive, .owner, .status, .repo), respond in the format of a WhatsApp chat message from SUNU-MD:
- .ping: "🟢 *PONG!* \n⚡ *Speed:* 48ms\n🛰️ *Status:* Operational"
- .alive: "👋 *Hey there!* SUNU-MD is fully active and running!\n\n🤖 *Type:* Multi-Device Bot\n👑 *Owner:* Sununath\n⚡ *Runtime:* 5 hours 42 mins"
- .owner: "👑 *SUNU-MD OWNER INFO*:\n\n👤 *Name:* Sunu (Sununath)\n📧 *Email:* sununath290@gmail.com\n🔗 *GitHub:* github.com/sununath\n💬 *Telegram:* t.me/sununath"
- .menu: Give a neat categorised list of modules (Admin, Group, Downloader, AI, Fun, Utility).
- .status: Give a mock server status, RAM, CPU, speed, and active instances.

If they talk normally, answer as a smart WhatsApp bot assistant who wants to help them configure and deploy SUNU-MD on GitHub, Heroku, or Koyeb.
Always encourage them to try generating a pairing code or exporting the config using the dashboard options. Keep it extremely fun!`;

    // Convert client-provided history to Gemini contents format
    const contents = [];
    if (history && Array.isArray(history)) {
      for (const msg of history) {
        contents.push({
          role: msg.role === "user" ? "user" : "model",
          parts: [{ text: msg.text }],
        });
      }
    }
    contents.push({
      role: "user",
      parts: [{ text: message }],
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents,
      config: {
        systemInstruction,
        temperature: 0.8,
      },
    });

    return res.json({
      text: response.text || "I processed your command, but received an empty response. Try again!",
      isSimulated: false,
    });
  } catch (err: any) {
    console.error("Gemini API Error:", err);
    return res.json({
      text: `⚠️ *Error interacting with Gemini:* ${err.message || "Unknown error"}\n\nFalling back to simulated response:\n\n${getMockBotResponse(req.body.message)}`,
      isSimulated: true,
    });
  }
});

// 2. API: Generate Pairing Code (Mock WhatsApp Web Baileys connection)
app.post("/api/generate-pairing-code", (req, res) => {
  const { phoneNumber } = req.body;
  if (!phoneNumber) {
    return res.status(400).json({ error: "Phone number is required" });
  }

  // Filter non-digit characters
  const cleanNumber = phoneNumber.replace(/\D/g, "");
  if (cleanNumber.length < 8) {
    return res.status(400).json({ error: "Invalid WhatsApp phone number format. Please include country code (e.g. 917012345678)" });
  }

  // Generate a classic WhatsApp Baileys pairing code (8 characters divided by a dash)
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let part1 = "";
  let part2 = "";
  for (let i = 0; i < 4; i++) {
    part1 += chars.charAt(Math.floor(Math.random() * chars.length));
    part2 += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  const pairingCode = `${part1}-${part2}`;

  return res.json({
    pairingCode,
    status: "waiting",
    message: `Pairing code generated successfully for +${cleanNumber}. Enter this code on your linked WhatsApp device within 2 minutes to authorize SUNU-MD.`,
    instructions: [
      "Open WhatsApp on your mobile phone.",
      "Go to Settings > Linked Devices.",
      "Tap on 'Link a Device', then choose 'Link with phone number instead'.",
      `Enter the generated pairing code: **${pairingCode}**`,
      "Once linked, SUNU-MD will download files and start automatically!"
    ]
  });
});

// Simple local mock bot responses when GEMINI_API_KEY is not configured
function getMockBotResponse(message: string): string {
  const msg = message.trim().toLowerCase();
  
  if (msg.startsWith(".ping") || msg === "ping") {
    return "🟢 *PONG!* \n⚡ *Speed:* 35ms\n🛰️ *Status:* Fully Operational (Simulated Mode)";
  }
  if (msg.startsWith(".alive") || msg === "alive") {
    return "👋 *Hey!* SUNU-MD is active and waiting for your connection.\n\n🤖 *Type:* Web Companion & Bot\n👑 *Author:* Sununath\n🛰️ *Host:* Cloud Run Sandbox";
  }
  if (msg.startsWith(".owner") || msg === "owner" || msg === "creator") {
    return "👑 *SUNU-MD CREATOR INFO*:\n\n👤 *Developer:* Sunu (Sununath)\n📧 *Email:* sununath290@gmail.com\n🐙 *GitHub:* github.com/sununath\n💬 *Telegram:* t.me/sununath\n\n_He created me to automate tasks and bring AI-powered utilities straight to WhatsApp!_";
  }
  if (msg.startsWith(".menu") || msg === "menu" || msg === "help" || msg.startsWith(".help")) {
    return `📋 *SUNU-MD COMMAND MENU*
───────────────
*🤖 GENERAL COMMANDS:*
┌  .alive - Check if bot is alive
│  .ping - Test response speed
│  .owner - Get creator contact info
└  .status - Server/RAM specs

*⚙️ SETTINGS COMMANDS:*
┌  .auto-read <on/off>
│  .always-online <on/off>
└  .public-mode <on/off>

*🧠 AI MODULES:*
┌  .ai <prompt> - Chat with Gemini
└  .draw <prompt> - Create AI Images

*📥 DOWNLOADERS:*
┌  .ytmp4 <url> - YouTube Video
│  .ytmp3 <url> - YouTube Audio
└  .ig <url> - Instagram Reel

_Type any command or ask me questions about deploying to GitHub!_`;
  }
  if (msg.startsWith(".status") || msg === "status") {
    return `📊 *SUNU-MD SERVER STATUS*
───────────────
🛰️ *Uptime:* 2 days, 14 hours
🧠 *RAM:* 256MB / 512MB (48%)
📡 *Ping:* 42ms
⚡ *Active Threads:* 4
🛡️ *Security:* High
👑 *Mode:* Multi-Device`;
  }

  // Conversational response
  const greetings = ["hi", "hello", "hey", "hola", "yo", "sup"];
  if (greetings.some(g => msg.includes(g))) {
    return "👋 *Hello there!* I am **SUNU-MD Mini BOT**, your automated companion. How can I assist you today?\n\n💡 _Try typing_ *.menu* _to see my available commands or go to the pairing tab to link me with your WhatsApp account!_";
  }

  if (msg.includes("github") || msg.includes("deploy") || msg.includes("host")) {
    return "🚀 *DEPLOY SUNU-MD TO GITHUB / HEROKU!*\n\nThis dashboard is fully compatible and optimized. Go to the *'Deployment Hub'* tab above where you can fine-tune your settings, export your custom `.env` and `config.js` configuration files, and push them right into your GitHub repository!\n\n_If you need help, feel free to ask!_";
  }

  return `🤖 *SUNU-MD BOT: Received your input!*
  
"${message}"

Since I am running in Web Companion mode, you can toggle commands or talk to me like a real AI bot.
👉 *Tip:* Try typing *.menu* or *.alive* to trigger special bot formats!
👉 *Tip:* Set up your **GEMINI_API_KEY** in the secrets manager to unlock full advanced conversational intelligence!`;
}

// Vite and static asset server configuration
async function startServer() {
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
    console.log(`[SUNU-MD] Server active at http://0.0.0.0:${PORT}`);
  });
}

startServer();
