const express = require('express');
const app = express();
const port = 3000;

// Sample data
const users = [
  { id: 1, name: "Avi" },
  { id: 2, name: "Mahesh" },
  { id: 3, name: "Virat" }
];

// Routes
app.get('/', (req, res) => {
  res.send('Hello from backend!');
});

app.get('/users', (req, res) => {
  res.json(users);
});

// Start server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
