const express = require("express");
const { getFeed } = require("../controllers/feed.controller");
const { verifyToken } = require("../middleware/auth");

const router = express.Router();

router.get("/", verifyToken, getFeed);

module.exports = router;
