const express = require('express');
const app = express();
const port = process.env.PORT || 3002;
app.use(express.json());

const orders = [];

app.get('/health', (_req, res) => {
  res.json({ status: 'Order Service is healthy' });
});

app.get('/orders', (_req, res) => {
  res.json(orders);
});

app.post('/orders', (req, res) => {
  const order = {
    id: orders.length + 1,
    userId: req.body.userId,
    productId: req.body.productId,
    timestamp: new Date().toISOString()
  };
  orders.push(order);
  res.status(201).json(order);
});

app.listen(port, '0.0.0.0', () => {
  console.log(`Order service running on port ${port}`);
});
