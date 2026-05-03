const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

const PORT = 3000;

// ✅ Replace with your API key
const API_KEY = "YOUR_API_KEY";

app.get("/api/water-quality", async (req, res) => {
  try {
    const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));

    const url = `http://api.openweathermap.org/data/2.5/air_pollution?lat=28.9845&lon=77.7064&appid=${API_KEY}`;

    const response = await fetch(url);
    const data = await response.json();

    res.json(data);

  } catch (error) {
    res.status(500).json({ error: "Failed to fetch data" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});