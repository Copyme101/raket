const WorkerPost = require("../models/WorkerPost");
const User = require("../models/User");
const Activity = require("../models/Activity");
const Conversation = require("../models/Conversation");
const {
  buildWorkerPostFeatures,
  buildWorkerFeatures,
  clusterItems,
  filterJobsBySkill,
  filterWorkersBySkill,
} = require("../services/matching.service");
const {
  refreshWorkerStats,
  refreshClientStats,
} = require("../services/stats.service");

async function createWorkerPost(req, res) {
  const { description, skills, location, schedule, pay, notes, coordinates } =
    req.body;
  try {
    const post = new WorkerPost({
      description,
      skills,
      location,
      schedule,
      pay,
      notes,
      coordinates,
      postedBy: req.user.userId,
    });
    await post.save();
    await Activity.create({
      user: req.user.userId,
      type: "posted_worker",
      workerPostRef: post._id,
    });

    res.status(201).json({ message: "Worker post created!", post });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function getSuggestedWorkerPosts(req, res) {
  try {
    const client = await User.findById(req.user.userId);
    const posts = await WorkerPost.find({ status: "open" }).populate(
      "postedBy",
      "name location jobsDone",
    );

    const clustered = clusterItems(
      posts,
      (post) => buildWorkerPostFeatures(post, client),
      3,
    );

    res.json(
      clustered.map((entry) => ({
        ...entry.item.toObject(),
        cluster: entry.cluster,
        score: entry.score,
      })),
    );
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function searchWorkerPosts(req, res) {
  const { query = "" } = req.query;
  try {
    const client = await User.findById(req.user.userId);
    const posts = await WorkerPost.find({ status: "open" }).populate(
      "postedBy",
      "name location jobsDone",
    );

    const filtered = filterJobsBySkill(posts, query);
    const clustered = clusterItems(
      filtered,
      (post) => buildWorkerPostFeatures(post, client, query),
      3,
    );

    res.json(
      clustered.map((entry) => ({
        ...entry.item.toObject(),
        cluster: entry.cluster,
        score: entry.score,
      })),
    );
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function listOpenWorkerPosts(req, res) {
  try {
    const posts = await WorkerPost.find({ status: "open" })
      .populate("postedBy", "name location jobsDone")
      .sort({ createdAt: -1 });
    res.json(posts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function getWorkerPostById(req, res) {
  try {
    const post = await WorkerPost.findById(req.params.id).populate(
      "postedBy",
      "name location jobsDone",
    );
    if (!post) return res.status(404).json({ error: "Worker post not found" });
    res.json(post);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

/**
 * Mirrors updateJobStatus, with roles reversed: the post's postedBy IS the worker here
 * (they advertised their availability); the other conversation participant is the client
 * who hired them.
 */
async function updateWorkerPostStatus(req, res) {
  const { status } = req.body;
  try {
    const post = await WorkerPost.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true },
    );
    if (!post) return res.status(404).json({ error: "Worker post not found" });

    const workerId = post.postedBy;
    const conv = await Conversation.findOne({ workerPostRef: post._id });
    const clientId = conv?.participants.find(
      (p) => p.toString() !== workerId.toString(),
    );

    if (status === "taken" && clientId) {
      await Activity.create({
        user: clientId,
        type: "hired",
        workerPostRef: post._id,
      });
      await User.findByIdAndUpdate(clientId, { $inc: { hires: 1 } });
    }

    if (status === "completed" || status === "not_completed") {
      await Activity.findOneAndUpdate(
        { user: workerId, workerPostRef: post._id },
        { type: status },
      );
      await refreshWorkerStats(workerId);

      if (clientId) {
        await Activity.findOneAndUpdate(
          { user: clientId, workerPostRef: post._id },
          { type: status },
        );
        await refreshClientStats(clientId);
      }
    }

    if (status === "open" && clientId) {
      await Activity.deleteOne({
        user: clientId,
        type: "hired",
        workerPostRef: post._id,
      });
    }

    res.json(post);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

/** A client searching for workers directly (not worker posts). */
async function searchWorkers(req, res) {
  const { query = "" } = req.query;
  try {
    const client = await User.findById(req.user.userId);
    const workers = await User.find({ _id: { $ne: req.user.userId } }).select(
      "-password",
    );

    const filtered = filterWorkersBySkill(workers, query);
    const clustered = clusterItems(
      filtered,
      (worker) => buildWorkerFeatures(worker, client, query),
      3,
    );

    res.json(
      clustered.map((entry) => ({
        ...entry.item.toObject(),
        cluster: entry.cluster,
        score: entry.score,
      })),
    );
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

module.exports = {
  createWorkerPost,
  getSuggestedWorkerPosts,
  searchWorkerPosts,
  listOpenWorkerPosts,
  getWorkerPostById,
  updateWorkerPostStatus,
  searchWorkers,
};
