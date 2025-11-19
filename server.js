import express from "express";
import fetch from "node-fetch";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Load API key from environment variable
const API_KEY = process.env.GOODSTACK_API_KEY;

if (!API_KEY) {
  console.warn("⚠️ WARNING: GOODSTACK_API_KEY is not set in environment variables.");
}

app.get("/search-company", async (req, res) => {
  try {
    const query = req.query.query || "993320958"; // Default query

    const url = `https://api.goodstack.io/v1/organisations/?pageSize=10&countryCode=USA&query=${query}&page=1`;

    const response = await fetch(url, {
      headers: {
        accept: "application/json",
        authorization: API_KEY
      }
    });

    const data = await response.json();
    res.json(data);

  } catch (error) {
    console.error("❌ Error:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});

