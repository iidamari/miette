// Mietteen AI-apuri, ensimmäinen versio
// Käyttö: node --env-file=.env apuri.mjs chicken
import { GoogleGenAI } from "@google/genai";

const aines = process.argv[2] || "chicken";

// 1. Haetaan reseptit TheMealDB:stä raaka-aineen mukaan
const vastaus = await fetch(
  `https://www.themealdb.com/api/json/v1/1/filter.php?i=${encodeURIComponent(aines)}`
);
if (!vastaus.ok) throw new Error("Reseptihaku epäonnistui");
const data = await vastaus.json();

if (!data.meals) {
  console.log(`Ainekselle "${aines}" ei löytynyt reseptejä.`);
  process.exit();
}

const nimet = data.meals.slice(0, 10).map((m) => m.strMeal);

// 2. Pyydetään kielimallia valitsemaan niistä yksi
const ai = new GoogleGenAI({}); // lukee GEMINI_API_KEY-muuttujan
const tulos = await ai.models.generateContent({
  model: "gemini-3.5-flash-lite",
  contents:
    `Käyttäjällä on: ${aines}. Valitse YKSI resepti vain tästä listasta ` +
    `ja perustele lyhyesti suomeksi: ${nimet.join(", ")}`,
});

console.log(tulos.text);
