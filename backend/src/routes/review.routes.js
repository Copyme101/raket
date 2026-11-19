const express = require("express");
const { submitReview, getReviewsForUser, checkReviewed } = require("../controllers/review.controller");
const { verifyToken } = require("../middleware/auth");

const router = express.Router();

router.post("/", verifyToken, submitReview);
router.get("/check", verifyToken, checkReviewed);
router.get("/user/:userId", getReviewsForUser);

module.exports = router;