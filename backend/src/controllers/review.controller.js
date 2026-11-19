const Review = require("../models/Review");
const { refreshRatingStats } = require("../services/stats.service");

async function submitReview(req, res) {
  const { revieweeId, job, jobRef, review, rating, revieweeRole } = req.body;

  if (!rating || rating < 1 || rating > 5) {
    return res.status(400).json({ error: "A rating from 1 to 5 is required." });
  }
  if (revieweeRole !== "worker" && revieweeRole !== "client") {
    return res
      .status(400)
      .json({ error: "revieweeRole must be 'worker' or 'client'." });
  }

  try {
    const newReview = new Review({
      reviewer: req.user.userId,
      reviewee: revieweeId,
      job,
      jobRef: jobRef || null,
      review: review || "",
      rating,
      revieweeRole,
    });
    await newReview.save();
    await refreshRatingStats(revieweeId, revieweeRole);

    res.status(201).json({ message: "Review submitted!" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function getReviewsForUser(req, res) {
  try {
    const reviews = await Review.find({ reviewee: req.params.userId })
      .populate("reviewer", "name")
      .sort({ createdAt: -1 });
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

/** Has the current user already reviewed this reviewee for this specific job? */
async function checkReviewed(req, res) {
  const { revieweeId, jobRef } = req.query;
  try {
    const existing = await Review.findOne({
      reviewer: req.user.userId,
      reviewee: revieweeId,
      jobRef: jobRef || null,
    });
    res.json({ reviewed: !!existing });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

module.exports = { submitReview, getReviewsForUser, checkReviewed };
