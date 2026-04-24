const express = require("express");
const fetch = require("node-fetch");

const app = express();

app.get("/", (req, res) => {
  res.send("Proxy is running. Use /proxy?url=https://example.com");
});

app.get("/proxy", async (req, res) => {
  const url = req.query.url;
  if (!url) return res.send("Missing URL");

  try {
    const response = await fetch(url);
    const data = await response.text();
    res.send(data);
  } catch (err) {
    res.send("Error fetching site");
  }
});

app.listen(process.env.PORT || 3000);
