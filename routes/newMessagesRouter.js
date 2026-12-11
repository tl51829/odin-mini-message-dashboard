// routes/newMessagesRouter.js
const { Router } = require("express");

const newMessagesRouter = Router();

newMessagesRouter.get("/", (req, res) => res.send("New!"));

module.exports = newMessagesRouter;