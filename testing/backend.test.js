
const request = require('supertest');
const express = require('express');
const redis = require('redis');
const app = express();
const client = redis.createClient();

app.use(express.json());

// Mock Redis
client.hincrby = jest.fn();
client.hgetall = jest.fn();

// Routes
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

app.get('/get-stats', (req, res) => {
  client.hgetall('countryVisits', (err, result) => {
    if (err) {
      return res.status(500).json({ error: 'Failed to retrieve stats' });
    }
    res.status(200).json(result);
  });
});

describe('GET /get-stats', () => {
  it('should return the country statistics', async () => {
    client.hgetall.mockResolvedValueOnce({ us: '100', cy: '200' });
    const response = await request(app).get('/get-stats');
    expect(response.status).toBe(200);
    expect(response.body).toEqual({ us: '100', cy: '200' });
  });
});

describe('POST /update-stats', () => {
  it('should update stats and return new count', async () => {
    client.hincrby.mockImplementationOnce((key, field, value, callback) => {
      callback(null, 101);
    });
    const response = await request(app)
      .post('/update-stats')
      .send({ country_code: 'us' });
    expect(response.status).toBe(200);
    expect(response.body.count).toBe(101);
  });
});
