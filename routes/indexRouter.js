// routes/indexRouter.js
const { Router } = require("express");
const messages = require("../models/messages");

const indexRouter = Router();

indexRouter.get("/", (req, res) => res.render("index", { messages: messages }));
indexRouter.get("/messages", (req, res) => res.redirect("/"));
indexRouter.get("/messages/:messageId", (req, res) => res.render("message", messages.find(message => message.id == req.params.messageId)));

module.exports = indexRouter;