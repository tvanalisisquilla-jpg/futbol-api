import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();
app.use(cors());

const API_KEY = "a8522df943a723f685a5a434e8153272";

app.get("/partido", async (req, res) => {
  const MATCH_ID = "1506045";

  try {
    const response = await fetch(`https://v3.football.api-sports.io/fixtures?id=${MATCH_ID}`, {
      method: "GET",
      headers: {
        "x-apisports-key": API_KEY
      }
    });

    const data = await response.json();
    res.json(data);

  } catch (error) {
    res.status(500).json({ error: "Error" });
  }
});

app.listen(3000, () => console.log("Servidor corriendo"));
