const express = require("express");
const cors = require("cors");
const mocks = require("../src/mocks/data");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/api/artists/top", (req, res) => {
  res.json(mocks.artists);
});

app.get("/api/artists/search", (req, res) => {
  const q = (req.query.query || "").toLowerCase();
  const results = mocks.artists.filter((a) => a.name.toLowerCase().includes(q));
  res.json(results);
});

app.get("/api/beats", (req, res) => {
  res.json(mocks.beats);
});

app.get("/api/lyrics", (req, res) => {
  res.json(mocks.lyrics);
});

const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`Mock backend listening on ${port}`));
