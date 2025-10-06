const express = require("express");
const router = express.Router();

// Demo artists (in real app, fetch from DB like MongoDB)
const demoArtists = [
  { id: 1, name: "Adele",isTop: true },
  { id: 2, name: "Beyoncé",isTop: false },
  { id: 3, name: "Drake", isTop: true},
  { id: 4, name: "Ed Sheeran",isTop: true },
  { id: 5, name: "Taylor Swift",isTop: false },
  { id: 6, name: "Billie Eilish",isTop: false },
  { id: 7, name: "The Weeknd" ,isTop: true},
];  

router.get("/search", (req, res) => {
  const query = req.query.query?.toLowerCase() || "";

  if (!query) {
    return res.json([]); // empty search
  }

  const results = demoArtists.filter((artist) =>
    artist.name.toLowerCase().includes(query)
  );

  setTimeout(() => {
    res.json(results);
  }, 400);
});

module.exports = {router,demoArtists};
