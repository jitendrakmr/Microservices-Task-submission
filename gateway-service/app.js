const express = require('express');
const axios = require('axios');
const app = express();
const port = process.env.PORT || 3003;
app.use(express.json());

const USER_SERVICE_URL = process.env.USER_SERVICE_URL || 'http://user-service:3000';
const PRODUCT_SERVICE_URL = process.env.PRODUCT_SERVICE_URL || 'http://product-service:3001';
const ORDER_SERVICE_URL = process.env.ORDER_SERVICE_URL || 'http://order-service:3002';

app.get('/health', (_req, res) => {
  res.json({ status: 'Gateway Service is healthy' });
});

app.get('/api/users', async (_req, res) => {
  try {
    const response = await axios.get(`${USER_SERVICE_URL}/users`);
    res.json(response.data);
  } catch (_error) {
    res.status(502).json({ error: 'Unable to fetch users from User Service' });
  }
});

app.get('/api/products', async (_req, res) => {
  try {
    const response = await axios.get(`${PRODUCT_SERVICE_URL}/products`);
    res.json(response.data);
  } catch (_error) {
    res.status(502).json({ error: 'Unable to fetch products from Product Service' });
  }
});

app.get('/api/orders', async (_req, res) => {
  try {
    const response = await axios.get(`${ORDER_SERVICE_URL}/orders`);
    res.json(response.data);
  } catch (_error) {
    res.status(502).json({ error: 'Unable to fetch orders from Order Service' });
  }
});

app.post('/api/orders', async (req, res) => {
  try {
    const response = await axios.post(`${ORDER_SERVICE_URL}/orders`, req.body);
    res.status(response.status).json(response.data);
  } catch (_error) {
    res.status(502).json({ error: 'Unable to create order through Order Service' });
  }
});

app.listen(port, '0.0.0.0', () => {
  console.log(`Gateway service running on port ${port}`);
});
