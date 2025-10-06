const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const beatsRoutes = require('./routes/beats');
const { router: artistRoutes } = require("./routes/artists");
const topArtists = require('./routes/topartists');
const app = express();
const PORT = 5000;

// Middleware
app.use(cors());              // Allows cross-origin requests (frontend 5173)
app.use(bodyParser.json());   // Parses incoming JSON requests

// Routes
app.use("/api/beats", beatsRoutes);
app.use("/api/artists",artistRoutes);
app.use("/api/artists",topArtists);
// Start server
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
