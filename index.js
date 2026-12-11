// index.js
const express = require('express');
const app = express();

const PORT = 3000;

app.get("/", (req, res) => res.send("Hi!"))

app.listen(PORT, error => {
    if (error) throw error;
    console.log(`Created Express app on port ${PORT}`);
})