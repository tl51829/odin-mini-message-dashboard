// index.js
const path = require("node:path");
const express = require("express");
const app = express();

const PORT = 3000;

const messages = [
  {
    text: "Hi there!",
    user: "Amando",
    added: new Date()
  },
  {
    text: "Hello World!",
    user: "Charles",
    added: new Date()
  }
];

// EJS
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

// Assets
app.use(express.static(path.join(__dirname, "public")));

// Routes
app.get("/", (req, res) => res.render("index", { messages: messages }));

app.listen(PORT, error => {
    if (error) throw error;
    console.log(`Created Express app on port ${PORT}`);
})