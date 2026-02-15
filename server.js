const express = require('express');
const app = express();

app.get('/paki-hapines', (req, res) => {
  res.send('Hello, Paki!');
});

app.listen(3000, () => {
  console.log('Server listening on port 3000');
});