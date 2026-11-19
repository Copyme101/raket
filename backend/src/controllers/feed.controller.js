const Job = require("../models/Job");
const WorkerPost = require("../models/WorkerPost");

async function getFeed(req, res) {
  const page = parseInt(req.query.page) || 1;
  const limit = 10;

  try {
    const jobs = await Job.find({ status: "open" }).populate("postedBy", "name location").lean();
    const workerPosts = await WorkerPost.find({ status: "open" })
      .populate("postedBy", "name location jobsDone")
      .lean();

    const merged = [
      ...jobs.map((j) => ({ ...j, postType: "job" })),
      ...workerPosts.map((w) => ({ ...w, postType: "workerPost" })),
    ].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

    const total = merged.length;
    const paginated = merged.slice((page - 1) * limit, page * limit);

    res.json({ posts: paginated, hasMore: page * limit < total, total });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

module.exports = { getFeed };
