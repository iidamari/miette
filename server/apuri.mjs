// MIETTE 2.0 – ensimmäinen AI-agentti

import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({});

const MODEL = "gemini-3.5-flash-lite";

const tools = [{
  functionDeclarations: [
    {
      name: "search_recipes",
      description:
        "Search TheMealDB for recipes. Use this when the user wants a recipe. Translate the ingredient into English.",
      parameters: {
        type: "OBJECT",
        properties: {
          ingredient: {
            type: "STRING",
            description: "Ingredient in English, for example chicken"
          }
        },
        required: ["ingredient"]
      }
    },
    {
      name: "get_recipe_details",
      description:
        "Get the full ingredients and cooking instructions for a selected recipe.",
      parameters: {
        type: "OBJECT",
        properties: {
          idMeal: {
            type: "STRING",
            description: "The recipe ID returned by search_recipes"
          }
        },
        required: ["idMeal"]
      }
    }
  ]
}];

// TYÖKALU 1: RESEPTIEN HAKU
async function searchRecipes({ ingredient }) {
  const url =
    "https://www.themealdb.com/api/json/v1/1/filter.php?i=" +
    encodeURIComponent(ingredient);

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Reseptihaku epäonnistui");
  }

  const data = await response.json();

  return {
    ingredient,
    meals: (data.meals || []).slice(0, 10).map(meal => ({
      idMeal: meal.idMeal,
      name: meal.strMeal
    }))
  };
}

// TYÖKALU 2: TÄYDELLINEN RESEPTI
async function getRecipeDetails({ idMeal }) {
  const url =
    "https://www.themealdb.com/api/json/v1/1/lookup.php?i=" +
    encodeURIComponent(idMeal);

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Reseptin haku epäonnistui");
  }

  const data = await response.json();

  if (!data.meals?.length) {
    throw new Error("Reseptiä ei löytynyt");
  }

  const meal = data.meals[0];

  const ingredients = [];

  for (let i = 1; i <= 20; i++) {
    const ingredient = meal[`strIngredient${i}`]?.trim();
    const measure = meal[`strMeasure${i}`]?.trim();

    if (ingredient) {
      ingredients.push(`${measure || ""} ${ingredient}`.trim());
    }
  }

  return {
    idMeal: meal.idMeal,
    name: meal.strMeal,
    category: meal.strCategory,
    area: meal.strArea,
    ingredients,
    instructions: meal.strInstructions
  };
}

// AGENTIN OHJEET
const systemInstruction = `
Olet Miette, ystävällinen suomenkielinen ruoka-assistentti.

Tehtäväsi on auttaa käyttäjää valmistamaan ruokaa
niistä aineksista, joita hänellä on kotona.

Voit käyttää kahta työkalua:

1. search_recipes:
Hae reseptejä TheMealDB-palvelusta.
Käytä tätä työkalua, kun käyttäjä pyytää reseptiehdotusta.
Muuta ainesosan nimi englanniksi hakua varten.

2. get_recipe_details:
Hae valitun reseptin täydelliset ainekset ja ohjeet.
Käytä tätä työkalua valittuasi reseptin.

Päätä itse, milloin työkalujen käyttö on tarpeellista.

Valitse resepti vain hakutuloksista.
Älä keksi reseptin aineksia tai valmistusohjeita.
Jos sopivaa reseptiä ei löydy, kerro siitä rehellisesti.

Vastaa aina suomeksi.

Esitä lopuksi:
- Reseptin nimi
- Valmistusaika, jos se on tiedossa
- Ainekset
- Selkeät valmistusohjeet
- Mahdolliset puuttuvat ainekset

Ole ystävällinen, selkeä ja kannustava.
`;

// KÄYNNISTÄ AGENTTI
const userPrompt =
  process.argv.slice(2).join(" ") ||
  "Minulla on kanaa. Etsi minulle sopiva resepti.";

const contents = [
  {
    role: "user",
    parts: [{ text: userPrompt }]
  }
];

console.log("\n🍳 MIETTE 2.0 käynnistyy...\n");

for (let step = 0; step < 6; step++) {
  const response = await ai.models.generateContent({
    model: MODEL,
    contents,
    config: {
      systemInstruction,
      tools
    }
  });

  const candidate = response.candidates?.[0];

  if (!candidate?.content) {
    throw new Error("Gemini ei palauttanut vastausta.");
  }

  const parts = candidate.content.parts || [];

  const calls = parts
    .filter(part => part.functionCall)
    .map(part => part.functionCall);

  // Jos työkaluja ei pyydetä, agentti on valmis.
  if (calls.length === 0) {
    const answer = parts
      .filter(part => part.text)
      .map(part => part.text)
      .join("\n");

    console.log("\n" + (answer || response.text || "Ei vastausta."));
    break;
  }

  // Tallennetaan mallin työkalupyyntö keskusteluun.
  contents.push(candidate.content);

  const functionResponses = [];

  // Suoritetaan mallin pyytämät työkalut.
  for (const call of calls) {
    console.log(`🔧 Miette käyttää työkalua: ${call.name}`);

    let result;

    try {
      if (call.name === "search_recipes") {
        result = await searchRecipes(call.args);
      } else if (call.name === "get_recipe_details") {
        result = await getRecipeDetails(call.args);
      } else {
        result = { error: "Tuntematon työkalu" };
      }
    } catch (error) {
      result = { error: error.message };
    }

    functionResponses.push({
      functionResponse: {
        name: call.name,
        response: result
      }
    });
  }

  // Palautetaan työkalujen tulokset Geminille.
  contents.push({
    role: "user",
    parts: functionResponses
  });
}

