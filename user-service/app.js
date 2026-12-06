const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.get('/health', (_req, res) => {
  res.json({ status: 'User Service is healthy' });
});

app.get('/users', (_req, res) => {
  res.json([
    { id: 1, name: 'John Doe' },
    { id: 2, name: 'Jane Smith' }
  ]);
});

app.listen(port, '0.0.0.0', () => {
  console.log(`User service running on port ${port}`);
});
