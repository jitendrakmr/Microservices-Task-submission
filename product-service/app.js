const express = require('express');
const app = express();
const port = process.env.PORT || 3001;

app.get('/health', (_req, res) => {
  res.json({ status: 'Product Service is healthy' });
});

app.get('/products', (_req, res) => {
  res.json([
    { id: 1, name: 'Laptop', price: 999 },
    { id: 2, name: 'Phone', price: 699 }
  ]);
});

app.listen(port, '0.0.0.0', () => {
  console.log(`Product service running on port ${port}`);
});
