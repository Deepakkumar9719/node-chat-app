const express = require("express");
const router = express.Router();
const chatController = require("../controllers/chatController");

// Main chat page
router.get("/", chatController.getChatPage);

module.exports = router;
