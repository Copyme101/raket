const Activity = require("../models/Activity");
const Job = require("../models/Job");
const Review = require("../models/Review");
const User = require("../models/User");

/** Recomputes a user's stats as a WORKER (jobsDone / jobCompletion) from their Activity ledger. */
async function refreshWorkerStats(workerId) {
  const completed = await Activity.countDocuments({
    user: workerId,
    type: "completed",
  });
  const notCompleted = await Activity.countDocuments({
    user: workerId,
    type: "not_completed",
  });
  const total = completed + notCompleted;
  const completion = total > 0 ? Math.round((completed / total) * 100) : 100;

  await User.findByIdAndUpdate(workerId, {
    jobsDone: completed,
    jobCompletion: completion,
  });
}

/**
 * Recomputes a user's stats as a CLIENT (transactionCompletion), combining:
 *  - jobs they posted (ground truth: Job.status), and
 *  - worker posts they hired from (tracked via their own Activity record on that hire).
 */
async function refreshClientStats(clientId) {
  const completedJobs = await Job.countDocuments({
    postedBy: clientId,
    status: "completed",
  });
  const notCompletedJobs = await Job.countDocuments({
    postedBy: clientId,
    status: "not_completed",
  });

  const completedHires = await Activity.countDocuments({
    user: clientId,
    type: "completed",
    workerPostRef: { $ne: null },
  });
  const notCompletedHires = await Activity.countDocuments({
    user: clientId,
    type: "not_completed",
    workerPostRef: { $ne: null },
  });

  const completed = completedJobs + completedHires;
  const notCompleted = notCompletedJobs + notCompletedHires;
  const total = completed + notCompleted;
  const completion = total > 0 ? Math.round((completed / total) * 100) : 100;

  await User.findByIdAndUpdate(clientId, { transactionCompletion: completion });
}

module.exports = { refreshWorkerStats, refreshClientStats, refreshRatingStats };

/**
 * Recomputes a user's average star rating in a given role (worker or client)
 * from all reviews they've received in that role, and updates the matching
 * User field (workerRating or clientRating).
 */
async function refreshRatingStats(userId, role) {
  const reviews = await Review.find({ reviewee: userId, revieweeRole: role });
  if (reviews.length === 0) return;

  const average =
    reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
  const rounded = Math.round(average * 10) / 10;

  if (role === "worker") {
    await User.findByIdAndUpdate(userId, { workerRating: rounded });
  } else {
    await User.findByIdAndUpdate(userId, { clientRating: rounded });
  }
}
