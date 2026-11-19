const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/auth.routes");
const userRoutes = require("./routes/user.routes");
const reviewRoutes = require("./routes/review.routes");
const trendingRoutes = require("./routes/trending.routes");
const jobRoutes = require("./routes/job.routes");
const workerPostRoutes = require("./routes/workerPost.routes");
const workerRoutes = require("./routes/worker.routes");
const feedRoutes = require("./routes/feed.routes");
const conversationRoutes = require("./routes/conversation.routes");

function createApp() {
  const app = express();

  app.use(cors());
  app.use(express.json());

  app.get("/api/health", (req, res) => res.json({ ok: true }));

  app.use("/api/auth", authRoutes);
  app.use("/api/users", userRoutes);
  app.use("/api/reviews", reviewRoutes);
  app.use("/api/trending", trendingRoutes);
  app.use("/api/jobs", jobRoutes);
  app.use("/api/workerposts", workerPostRoutes);
  app.use("/api/workers", workerRoutes);
  app.use("/api/feed", feedRoutes);
  app.use("/api/conversations", conversationRoutes);

  return app;
}

module.exports = { createApp };
