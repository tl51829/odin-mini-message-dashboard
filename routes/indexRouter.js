// routes/indexRouter.js
const { Router } = require("express");
const messages = require("../constant");

const indexRouter = Router();

indexRouter.get("/", (req, res) => res.render("index", { messages: messages }));

module.exports = indexRouter;