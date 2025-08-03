
var express = require('express');
var router = express.Router();

// GET home page (optional, can be removed if not needed)
router.get('/', function(req, res, next) {
  res.send('Backend is running');
});

// GET /api/hello endpoint for React frontend to test
router.get('/api/hello', function(req, res) {
  res.json({ message: 'Hello from backend!' });
});

module.exports = router;
