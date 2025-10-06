// routes/beats.js
const express = require('express');
const router = express.Router();

// Temporary in-memory data (later: database)
const beats = [
  { id: 1, title: 'Beat Title 1', producer: 'Producer 1', image: '' },
  { id: 2, title: 'Beat Title 2', producer: 'Producer 2', image: '' },
  { id: 3, title: 'Beat Title 3', producer: 'Producer 3', image: '' },
  { id: 4, title: 'Beat Title 4', producer: 'Producer 4', image: '' },
  { id: 55, title: 'Beat Title 5', producer: 'Producer 3', image: '' },
  { id: 6, title: 'Beat Title 6', producer: 'Producer 4', image: '' },
];

router.get('/', (req, res) => {
  res.json(beats);
});

module.exports = router;
