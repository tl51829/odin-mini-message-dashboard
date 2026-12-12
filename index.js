// index.js
const path = require("node:path");
const express = require("express");
const app = express();
const indexRouter = require("./routes/indexRouter");
const newMessagesRouter = require("./routes/newMessagesRouter");

const PORT = 3000;

// EJS
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

// Assets
app.use(express.static(path.join(__dirname, "public")));

// Allow Parsing of Forms
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/", indexRouter);
app.use("/new", newMessagesRouter);

app.listen(PORT, error => {
    if (error) throw error;
    console.log(`Created Express app on port ${PORT}`);
})