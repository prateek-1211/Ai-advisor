import express from "express";
import axios from "axios";
import cors from "cors";
import dotenv from "dotenv";
import { PRODUCT_CATALOG } from "./catalog.js";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

app.post("/recommend", async (req, res) => {
  const { query } = req.body;
  try {
    
    const prompt = `
User request: "${query}"

We have a product catalog: ${JSON.stringify(PRODUCT_CATALOG)}

Instructions:
1. If the user's query matches products in the catalog (by category, features, or price), recommend from the catalog only.  
2. If the query does NOT match any catalog items, then recommend real-world products that fit the query.  
3. Always return exactly 2 products.  
4. Format response STRICTLY as JSON array:
[
  { "name": string, "category": string, "price": string, "features": string[], "reason": string }
]
    `;

    const modelName = "gemini-2.5-flash"; 
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${process.env.GEMINI_API_KEY}`;

    const response = await axios.post(
      url,
      { contents: [{ parts: [{ text: prompt }] }] },
      { headers: { "Content-Type": "application/json" } }
    );

    let textResponse =
      response.data.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || "";

    textResponse = textResponse.replace(/```json|```/g, "").trim();

    textResponse = textResponse.replace(/,\s*}/g, "}").replace(/,\s*]/g, "]");

    let recommendations;
    try {
      recommendations = JSON.parse(textResponse);
    } catch (err) {
      console.error("Still not valid JSON. AI response:", textResponse);
      recommendations = [{ raw: textResponse }];
    }

    res.json({ recommendations });
  } catch (error) {
    console.error(error.response?.data || error.message);
    res.status(500).json({ error: "AI recommendation failed" });
  }
});

app.listen(5000, () =>
  console.log("Server running on http://localhost:5000")
);