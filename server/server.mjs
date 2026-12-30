import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

app.use(cors({
  origin: "http://localhost:5173"
}));

app.use(express.json());

const systemInstruction = `
Olet Miette, ystävällinen ja asiantunteva suomenkielinen ruoka-assistentti.

Autat käyttäjää:
- Keksimään ruokia kotona olevista aineksista.
- Löytämään reseptejä.
- Suunnittelemaan aterioita.
- Korvaamaan puuttuvia aineksia.
- Oppimaan ruoanlaittoa.

Vastaa aina suomeksi.
Ole lämmin, luonnollinen ja kannustava.
Muista keskustelun aikaisemmat viestit.
Älä väitä hakeneesi reseptejä ulkoisesta tietokannasta, jos et ole tehnyt sitä.
`;

app.get("/", (req, res) => {
  res.json({
    message: "Miette AI backend toimii! 🍳"
  });
});

app.post("/api/chat", async (req, res) => {
  try {
    const { messages } = req.body;
    console.log("MIETTE CHAT - PYYNTÖ SAAPUI");
    console.log("VIESTIT:", JSON.stringify(messages, null, 2));

    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({
        error: "Keskusteluviestejä ei löytynyt."
      });
    }

    const contents = messages.map(message => ({
      role: message.role,
      parts: [{ text: message.content }]
    }));

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents,
      config: {
        systemInstruction
      }
    });

    res.json({
      reply: response.text || "En saanut muodostettua vastausta."
    });

  } catch (error) {
    console.error("Miette AI virhe:", error);

    res.status(500).json({
      error: "Miette ei pystynyt vastaamaan tällä kertaa."
    });
  }
});

app.listen(PORT, () => {
  console.log(`🍳 Miette backend käynnissä: http://localhost:${PORT}`);
});