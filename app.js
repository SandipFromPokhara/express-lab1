const express = require('express');
const app = express();
const port = 3001;

// Registering routes for the root endpoint
app.get('/', (req, res) => {
  res.send('Hello World!');
});

// Starting the server and listening on the specified port
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});