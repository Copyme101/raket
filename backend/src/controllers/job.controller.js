const Job = require("../models/Job");
const User = require("../models/User");
const Activity = require("../models/Activity");
const Conversation = require("../models/Conversation");
const {
  buildJobFeatures,
  clusterItems,
  filterJobsBySkill,
} = require("../services/matching.service");
const {
  refreshWorkerStats,
  refreshClientStats,
} = require("../services/stats.service");

async function createJob(req, res) {
  const {
    title,
    description,
    skills,
    location,
    schedule,
    pay,
    notes,
    coordinates,
  } = req.body;
  try {
    const job = new Job({
      title,
      description,
      skills,
      location,
      schedule,
      pay,
      notes,
      coordinates,
      postedBy: req.user.userId,
    });
    await job.save();
    await User.findByIdAndUpdate(req.user.userId, { $inc: { jobsPosted: 1 } });
    await Activity.create({
      user: req.user.userId,
      type: "posted_job",
      jobRef: job._id,
    });

    res.status(201).json({ message: "Job posted successfully!", job });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function getSuggestedJobs(req, res) {
  try {
    const worker = await User.findById(req.user.userId);
    const jobs = await Job.find({ status: "open" }).populate(
      "postedBy",
      "name location",
    );

    const clustered = clusterItems(
      jobs,
      (job) => buildJobFeatures(job, worker),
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

async function searchJobs(req, res) {
  const { query = "" } = req.query;
  try {
    const worker = await User.findById(req.user.userId);
    const jobs = await Job.find({ status: "open" }).populate(
      "postedBy",
      "name location",
    );

    const filtered = filterJobsBySkill(jobs, query);
    const clustered = clusterItems(
      filtered,
      (job) => buildJobFeatures(job, worker, query),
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

async function listOpenJobs(req, res) {
  try {
    const jobs = await Job.find({ status: "open" })
      .populate("postedBy", "name location")
      .sort({ createdAt: -1 });
    res.json(jobs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function getJobById(req, res) {
  try {
    const job = await Job.findById(req.params.id).populate(
      "postedBy",
      "name location",
    );
    if (!job) return res.status(404).json({ error: "Job not found" });
    res.json(job);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function updateJobStatus(req, res) {
  const { status } = req.body;
  try {
    const job = await Job.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true },
    );
    if (!job) return res.status(404).json({ error: "Job not found" });

    const conv = await Conversation.findOne({ jobRef: job._id });
    const workerId = conv?.participants.find(
      (p) => p.toString() !== job.postedBy.toString(),
    );

    if (status === "taken" && workerId) {
      await Activity.create({
        user: workerId,
        type: "got_hired",
        jobRef: job._id,
      });
      await User.findByIdAndUpdate(job.postedBy, { $inc: { hires: 1 } });
    }

    if (status === "completed" || status === "not_completed") {
      if (workerId) {
        await Activity.findOneAndUpdate(
          { user: workerId, jobRef: job._id },
          { type: status },
        );
        await refreshWorkerStats(workerId);
      }
      await Activity.findOneAndUpdate(
        { user: job.postedBy, jobRef: job._id },
        { type: status },
      );
      await refreshClientStats(job.postedBy);
    }

    if (status === "open" && workerId) {
      await Activity.deleteOne({
        user: workerId,
        type: "got_hired",
        jobRef: job._id,
      });
    }

    res.json(job);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

module.exports = {
  createJob,
  getSuggestedJobs,
  searchJobs,
  listOpenJobs,
  getJobById,
  updateJobStatus,
};
