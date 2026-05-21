const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 8080;

app.use(cors());
app.use(express.static(__dirname));

app.use("/api", async (req, res) => {
  try {
    const url = "https://api.mangadex.org" + req.url;
    const response = await fetch(url);
    const data = await response.text();

    res.status(response.status);
    res.setHeader("Content-Type", response.headers.get("content-type") || "application/json");
    res.send(data);
  } catch (err) {
    res.status(500).json({ error: "Proxy API error", details: err.message });
  }
});

app.get("/img-proxy", async (req, res) => {
  try {
    const imageUrl = req.query.url;
    if (!imageUrl) return res.status(400).send("Missing image URL");

    const response = await fetch(imageUrl);
    const buffer = Buffer.from(await response.arrayBuffer());

    res.status(response.status);
    res.setHeader("Content-Type", response.headers.get("content-type") || "image/jpeg");
    res.send(buffer);
  } catch (err) {
    res.status(500).send("Image proxy error: " + err.message);
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});