const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema({
  reviewer: { type: mongoose.Schema.Types.ObjectId, ref: "User" }, // who left the review
  reviewee: { type: mongoose.Schema.Types.ObjectId, ref: "User" }, // who received the review
  job: { type: String, required: true },
  jobRef: { type: mongoose.Schema.Types.ObjectId, ref: "Job", default: null },
  review: { type: String, default: "" },
  rating: { type: Number, required: true, min: 1, max: 5 },
  // Which capacity the REVIEWEE was acting in for this transaction - determines
  // whether this rating feeds into their workerRating or clientRating average.
  revieweeRole: { type: String, enum: ["worker", "client"], required: true },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Review", reviewSchema);
