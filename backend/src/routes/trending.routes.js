const express = require("express");
const { recordKeyword, getTopKeywords } = require("../controllers/trending.controller");

const router = express.Router();

router.post("/", recordKeyword);
router.get("/", getTopKeywords);

module.exports = router;
