const Conversation = require("../models/Conversation");
const Message = require("../models/Message");

async function listConversations(req, res) {
  try {
    const conversations = await Conversation.find({
      participants: req.user.userId,
    })
      .populate("participants", "name location")
      .sort({ lastMessageAt: -1 });
    res.json(conversations);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function getConversationById(req, res) {
  try {
    const conversation = await Conversation.findById(req.params.id).populate(
      "participants",
      "name location",
    );
    if (!conversation)
      return res.status(404).json({ error: "Conversation not found" });

    const isParticipant = conversation.participants.some(
      (p) => p._id.toString() === req.user.userId,
    );
    if (!isParticipant)
      return res.status(403).json({ error: "Not a participant" });

    res.json(conversation);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function startOrGetConversation(req, res) {
  const { recipientId, jobRef, workerPostRef } = req.body;
  try {
    // One thread per PERSON (like normal messaging), not per transaction -
    // otherwise the same contact shows up multiple times in the conversation list.
    let conversation = await Conversation.findOne({
      participants: { $all: [req.user.userId, recipientId] },
    });

    if (!conversation) {
      conversation = new Conversation({
        participants: [req.user.userId, recipientId],
        jobRef: jobRef || null,
        workerPostRef: workerPostRef || null,
      });
      await conversation.save();
    } else if (jobRef || workerPostRef) {
      // A new application/negotiation with this same person - make it the
      // active transaction for this thread. Fully replace both fields (not
      // just patch jobRef) so an old workerPostRef can't linger and get
      // mistaken for the current deal, and vice versa.
      conversation.jobRef = jobRef || null;
      conversation.workerPostRef = workerPostRef || null;
      await conversation.save();
    }

    await conversation.populate("participants", "name location");
    res.json(conversation);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function listMessages(req, res) {
  try {
    const messages = await Message.find({ conversationId: req.params.id })
      .populate("sender", "name")
      .sort({ createdAt: 1 });
    res.json(messages);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

function summarizeLastMessage(type, content) {
  if (type === "application") return "Sent an application";
  if (type === "hire_request") return "Sent a hire request";
  return content;
}

async function sendMessage(req, res) {
  const { type, content, applicationData } = req.body;
  try {
    const message = new Message({
      conversationId: req.params.id,
      sender: req.user.userId,
      type: type || "text",
      content: content || "",
      applicationData: applicationData || {},
    });
    await message.save();
    await message.populate("sender", "name");

    await Conversation.findByIdAndUpdate(req.params.id, {
      lastMessage: summarizeLastMessage(type, content),
      lastMessageAt: new Date(),
    });

    res.status(201).json(message);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

module.exports = {
  listConversations,
  getConversationById,
  startOrGetConversation,
  listMessages,
  sendMessage,
};
