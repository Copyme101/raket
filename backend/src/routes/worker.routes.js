const express = require("express");
const { searchWorkers } = require("../controllers/workerPost.controller");
const { verifyToken } = require("../middleware/auth");

const router = express.Router();

// GET /api/workers/search?query= — a client searching for workers directly.
router.get("/search", verifyToken, searchWorkers);

module.exports = router;
