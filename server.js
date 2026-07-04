const express = require("express");
const cors = require("cors");
const fetch = require("node-fetch");

const app = express();
app.use(cors());
app.use(express.json());

// Status route
app.get("/", (req, res) => {
  res.json({ message: "Country Explorer API is running" });
});

// Get all countries
app.get("/countries", async (req, res) => {
  const response = await fetch("https://restcountries.com/v3.1/all");
  const data = await response.json();
  res.json(data);
});

// Search by name
app.get("/countries/:name", async (req, res) => {
  const { name } = req.params;
  const response = await fetch(`https://restcountries.com/v3.1/name/${name}`);
  const data = await response.json();
  res.json(data);
});

// Filter by region
app.get("/region/:region", async (req, res) => {
  const { region } = req.params;
  const response = await fetch(`https://restcountries.com/v3.1/region/${region}`);
  const data = await response.json();
  res.json(data);
});

app.listen(3000, () => console.log("Country Explorer API running on port 3000"));
