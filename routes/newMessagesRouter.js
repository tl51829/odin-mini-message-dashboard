// routes/newMessagesRouter.js
const { Router } = require("express");
const messages = require("../constant");

const newMessagesRouter = Router();

newMessagesRouter.get("/", (req, res) => res.render("form"));
newMessagesRouter.post("/", (req, res) => {
    messages.push({ text: req.body.messageText, user: req.body.messageUser, added: new Date() });
    res.redirect("/");
});

module.exports = newMessagesRouter;