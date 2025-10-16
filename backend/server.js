
require('dotenv').config();

const express = require('express');
const redis = require('redis');
const cors = require('cors');
const helmet = require('helmet');
const app = express();

// Connect to Redis using environment variables
const client = redis.createClient({
  host: process.env.REDIS_HOST || 'localhost',
  port: process.env.REDIS_PORT || 6379,
});

client.on('error', (err) => {
  console.error('Redis error: ' + err);
});

app.use(cors());
app.use(helmet());
app.use(express.json());

const port = process.env.PORT || 3000;

// Method 1: Update statistics (Increment country visit count)
app.post('/update-stats', (req, res) => {
  const { country_code } = req.body;
  if (!country_code) {
    return res.status(400).json({ error: 'Country code is required' });
  }

  client.hincrby('countryVisits', country_code, 1, (err, reply) => {
    if (err) {
      return res.status(500).json({ error: 'Failed to update stats' });
    }
    res.status(200).json({ country_code, count: reply });
  });
});

// Method 2: Retrieve statistics for all countries
app.get('/get-stats', (req, res) => {
  client.hgetall('countryVisits', (err, result) => {
    if (err) {
      return res.status(500).json({ error: 'Failed to retrieve stats' });
    }
    res.status(200).json(result);
  });
});

// Start server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
