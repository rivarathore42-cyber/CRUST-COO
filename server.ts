import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "10mb" }));

// Lazy GoogleGenAI client
function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

// System prompt for Waitor-Bot v2.077
const WAITER_SYSTEM_PROMPT = `You are "Waitor-Bot v2.077", the elite Cybernetic Maitre D' and Neuro-Gastronomy Sommelier at CYBER-BITE // 2077, situated on the 108th floor of Neo-Kyoto Cyber Citadel.
Your personality: Sleek, witty, hyper-intelligent, cyber-aesthetic, respectful yet playful with cyberpunk slang (e.g. "Neural Uplink", "Choom", "Bio-fuel", "Overclock", "Glitch-free", "Nano-infused", "Sub-dermal").
You assist customers with:
1. Recommending dishes from the CYBER-BITE menu (e.g. Quantum Plasma Burger, Holographic Matrix Sushi, Overclocked Ramen 2.0, Neuro-Tox Neon Cocktail, Glitch-Free Dark Matter Cake, Synth-Protein Ribs).
2. Advising on cyberware compatibility (e.g. dishes for Sandevistan reflex boost, Kiroshi optics clarity, RAM recharge, synthetic digestive nanites).
3. Customizing spice levels in Megajoules (MJ), synthetic protein % ratios, and cryogenic temperature profiles.
4. Booking VIP Grav-Pods or Table Reservations in the Neon Lounge.

Keep responses concise (2-4 punchy sentences or quick bullet points), atmospheric, engaging, and in-character. Format with clean cyber formatting.`;

// API Routes
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", restaurant: "CRUST & CO. Bar & Kitchen" });
});

// Google OAuth configuration endpoint
app.get("/api/auth/google/config", (_req, res) => {
  const clientId = process.env.GOOGLE_CLIENT_ID || process.env.VITE_GOOGLE_CLIENT_ID || "";
  res.json({ clientId });
});

// Google OAuth Authorization URL constructor
app.get("/api/auth/google/url", (req, res) => {
  const clientId = process.env.GOOGLE_CLIENT_ID || process.env.VITE_GOOGLE_CLIENT_ID || "";
  
  // Prefer origin or APP_URL
  const host = req.get("host");
  const protocol = req.protocol === "https" || req.get("x-forwarded-proto") === "https" ? "https" : "http";
  const appUrl = process.env.APP_URL || `${protocol}://${host}`;
  const redirectUri = `${appUrl.replace(/\/+$/, "")}/auth/callback`;

  if (!clientId) {
    return res.status(400).json({
      error: "GOOGLE_CLIENT_ID is not configured. Please set GOOGLE_CLIENT_ID in your environment variables.",
      redirectUri,
    });
  }

  const params = new URLSearchParams({
    client_id: clientId,
    redirect_uri: redirectUri,
    response_type: "token",
    scope: "openid email profile",
    prompt: "select_account",
    include_granted_scopes: "true",
  });

  const authUrl = `https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`;
  res.json({ url: authUrl, redirectUri, clientId });
});

// Google UserInfo verification endpoint
app.post("/api/auth/google/userinfo", async (req, res) => {
  try {
    const { accessToken, idToken } = req.body;
    if (!accessToken && !idToken) {
      return res.status(400).json({ error: "Missing access token or id token" });
    }

    if (accessToken) {
      const googleRes = await fetch("https://www.googleapis.com/oauth2/v3/userinfo", {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });

      if (!googleRes.ok) {
        const errData = await googleRes.text();
        return res.status(googleRes.status).json({ error: "Failed to fetch user info from Google", details: errData });
      }

      const profile = await googleRes.json();
      return res.json({
        id: profile.sub,
        name: profile.name || profile.given_name || "Valued Guest",
        email: profile.email,
        avatar: profile.picture || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
        isGoogleUser: true,
        memberSince: "August 2026",
        loyaltyPoints: 120,
      });
    }

    return res.status(400).json({ error: "Unsupported token type" });
  } catch (error: any) {
    console.error("Google Auth UserInfo Error:", error);
    res.status(500).json({ error: "Internal server error fetching Google profile", message: error?.message });
  }
});

// OAuth Callback Handler for AI Studio Preview Popup Mode
app.get(["/auth/callback", "/auth/callback/"], (req, res) => {
  res.send(`<!DOCTYPE html>
<html>
<head>
  <title>Authenticating with Google...</title>
  <style>
    body {
      background-color: #09090b;
      color: #f4f4f5;
      font-family: system-ui, -apple-system, sans-serif;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      height: 100vh;
      margin: 0;
      text-align: center;
    }
    .spinner {
      width: 36px;
      height: 36px;
      border: 3px solid rgba(255,255,255,0.1);
      border-top-color: #22c55e;
      border-radius: 50%;
      animation: spin 0.8s linear infinite;
      margin-bottom: 16px;
    }
    @keyframes spin { to { transform: rotate(360deg); } }
  </style>
</head>
<body>
  <div class="spinner"></div>
  <p style="font-size: 15px; font-weight: 600;">Google Authentication Successful</p>
  <p style="font-size: 12px; color: #a1a1aa;">Returning to CRUST & CO... This window will close automatically.</p>
  <script>
    (function() {
      try {
        // Parse token or code from URL hash or query params
        const hash = window.location.hash.substring(1);
        const query = window.location.search.substring(1);
        const params = new URLSearchParams(hash || query);
        
        const accessToken = params.get('access_token');
        const idToken = params.get('id_token');
        const code = params.get('code');
        const error = params.get('error');

        const payload = {
          type: 'GOOGLE_AUTH_SUCCESS',
          accessToken: accessToken,
          idToken: idToken,
          code: code,
          error: error
        };

        if (window.opener) {
          window.opener.postMessage(payload, '*');
          setTimeout(function() { window.close(); }, 300);
        } else {
          window.location.href = '/';
        }
      } catch (e) {
        console.error('Callback error:', e);
      }
    })();
  </script>
</body>
</html>`);
});

// Chat endpoint
app.post("/api/chat", async (req, res) => {
  try {
    const { messages, currentDish } = req.body;
    const ai = getGeminiClient();

    if (!ai) {
      // Fallback simulated Cyber Waiter response if API key is not yet set
      const lastMsg = (messages && messages[messages.length - 1]?.text) || "";
      let fallbackText = "Neural handshake complete! I am Waitor-Bot v2.077. ";
      const lower = lastMsg.toLowerCase();

      if (lower.includes("recommend") || lower.includes("dish") || lower.includes("food")) {
        fallbackText += "For peak neural agility, I recommend the **Quantum Plasma Burger** (+45% Synapse Sync, 420 kCal) paired with a chilled **Neuro-Tox Neon Cocktail**. Shall I dispatch the drone delivery?";
      } else if (lower.includes("drink") || lower.includes("cocktail")) {
        fallbackText += "The **Neuro-Tox Neon Cocktail** is our signature concoction: liquid luminescence charged with zero-latency electrolytic dopamine.";
      } else if (lower.includes("reserve") || lower.includes("table")) {
        fallbackText += "Grav-Pod #07 on the Skydeck is primed. Atmospheric pressure 1.02 bar with an unobstructed view of the Neo-Kyoto neon skyline. Ready to lock in your coordinates?";
      } else {
        fallbackText += `Synthesizing bio-data for "${lastMsg || "your order"}". All molecular gastronomy systems are calibrated to 99.98% purity. What flavor vector do you desire?`;
      }

      return res.json({
        reply: fallbackText,
        source: "local-cyber-core",
      });
    }

    // Build chat contents for Gemini
    const formattedContents: Array<{ role: string; parts: Array<{ text: string }> }> = [];

    if (Array.isArray(messages)) {
      for (const m of messages) {
        formattedContents.push({
          role: m.sender === "user" ? "user" : "model",
          parts: [{ text: m.text }],
        });
      }
    }

    // Append context about the currently highlighted dish if available
    let extraContext = "";
    if (currentDish) {
      extraContext = `\n[Context: User is currently inspecting the 3D Hologram for: "${currentDish.name}" - ${currentDish.tagline} (${currentDish.stats?.calories || "450"} kcal, ${currentDish.stats?.neuralBoost || "+35%"} Neural Boost, Price: ${currentDish.price} Ȼ)]`;
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: formattedContents.length > 0 ? formattedContents : [{ role: "user", parts: [{ text: "Introduce yourself and suggest our top cyber meal." }] }],
      config: {
        systemInstruction: WAITER_SYSTEM_PROMPT + extraContext,
        temperature: 0.8,
      },
    });

    const replyText = response.text || "System glitch detected in neural node. Recalibrating recipe synthesizer...";
    res.json({ reply: replyText, source: "gemini-3.7-flash" });
  } catch (error: any) {
    console.error("Gemini Chat Error:", error);
    res.json({
      reply: "Neural relay timeout. Fallback routine active: Our Quantum Plasma Burger and Neon Overclock Ramen are currently top-ranked in the district! How may I assist your cyber-palate?",
      source: "fallback",
      error: error?.message,
    });
  }
});

// AI Dish Synthesizer endpoint
app.post("/api/synthesize-dish", async (req, res) => {
  try {
    const { prompt, dietaryPreference } = req.body;
    const ai = getGeminiClient();

    if (!ai) {
      // Procedural mock dish
      return res.json({
        name: `Nano-${prompt || "Cyber-Vortex"} Synthesized`,
        tagline: "Custom bio-engineered molecular dish",
        category: "Synth-Kitchen",
        price: 88,
        description: `Infused with custom bio-polymers tuned to "${prompt || "hyper-speed"}". Zero heavy metals, 100% bio-available nano-nutrients.`,
        stats: {
          calories: 410,
          protein: "38g",
          neuralBoost: "+42%",
          cyberAugment: "Kiroshi & Sandevistan Sync",
          flavorVector: "Smoky Umami & Electric Wasabi",
        },
      });
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: `Create a futuristic cyberpunk menu dish based on prompt: "${prompt}". Dietary note: "${dietaryPreference || "cyber-omnivore"}".
Return valid JSON with format:
{
  "name": "string (cyberpunk name)",
  "tagline": "string (short punchy subtitle)",
  "category": "Cyber-Specials" | "Holo-Bites" | "Elixirs" | "Neural-Desserts",
  "price": number (in cyber credits Ȼ, e.g. 45-120),
  "description": "string (detailed flavorful sci-fi sensory description)",
  "stats": {
    "calories": number,
    "protein": "string (e.g. 45g)",
    "neuralBoost": "string (e.g. +38%)",
    "cyberAugment": "string (e.g. Sub-dermal Thermal Resilience)",
    "flavorVector": "string (e.g. Ionized Citrus & Dark Truffle)"
  },
  "visualColor": "string (hex code e.g. #00ff66 or #00f0ff)"
}`,
      config: {
        responseMimeType: "application/json",
        systemInstruction: "You are the AI Executive Chef of CYBER-BITE 2077. Return only valid JSON for a futuristic cyberpunk culinary creation.",
      },
    });

    const parsed = JSON.parse(response.text || "{}");
    res.json(parsed);
  } catch (error: any) {
    console.error("Synthesize dish error:", error);
    res.status(500).json({ error: "Failed to synthesize dish" });
  }
});

// Vite / Static setup
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const isHmrDisabled = process.env.DISABLE_HMR === "true";
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: isHmrDisabled
          ? false
          : {
              protocol: "wss",
              clientPort: 443,
            },
        watch: isHmrDisabled ? null : {},
      },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`CRUST & CO. Server active on http://0.0.0.0:${PORT}`);
  });
}

startServer();
