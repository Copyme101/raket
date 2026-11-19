const express = require("express");
const {
  listConversations,
  getConversationById,
  startOrGetConversation,
  listMessages,
  sendMessage,
} = require("../controllers/conversation.controller");
const { verifyToken } = require("../middleware/auth");

const router = express.Router();

router.get("/", verifyToken, listConversations);
router.post("/", verifyToken, startOrGetConversation);
router.get("/:id", verifyToken, getConversationById);
router.get("/:id/messages", verifyToken, listMessages);
router.post("/:id/messages", verifyToken, sendMessage);

module.exports = router;
