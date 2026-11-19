const User = require("../models/User");
const Activity = require("../models/Activity");
const Job = require("../models/Job");
const WorkerPost = require("../models/WorkerPost");

async function getUserById(req, res) {
  try {
    const user = await User.findById(req.params.id).select("-password");
    if (!user) return res.status(404).json({ error: "User not found" });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function searchUsers(req, res) {
  const { query } = req.query;
  if (!query?.trim()) return res.json([]);
  try {
    const users = await User.find({
      $or: [
        { name: { $regex: query, $options: "i" } },
        { skills: { $elemMatch: { $regex: query, $options: "i" } } },
      ],
    })
      .select("-password")
      .limit(5);
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function updateCoordinates(req, res) {
  const { latitude, longitude } = req.body;
  try {
    const user = await User.findByIdAndUpdate(
      req.user.userId,
      { coordinates: { latitude, longitude } },
      { new: true },
    );
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function updateLocation(req, res) {
  try {
    const user = await User.findByIdAndUpdate(
      req.user.userId,
      { location: req.body.location },
      { new: true },
    );
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function updateSkills(req, res) {
  try {
    const user = await User.findByIdAndUpdate(
      req.user.userId,
      { skills: req.body.skills },
      { new: true },
    );
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function updateAvailability(req, res) {
  try {
    const user = await User.findByIdAndUpdate(
      req.user.userId,
      { availability: req.body.availability },
      { new: true },
    );
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function getActivity(req, res) {
  try {
    const activities = await Activity.find({ user: req.params.userId })
      .sort({ createdAt: -1 })
      .limit(20);

    const populated = await Promise.all(
      activities.map(async (act) => {
        if (act.jobRef) {
          const job = await Job.findById(act.jobRef).populate("postedBy", "name location");
          return { ...act.toObject(), post: job ? { ...job.toObject(), postType: "job" } : null };
        }
        if (act.workerPostRef) {
          const wp = await WorkerPost.findById(act.workerPostRef).populate("postedBy", "name location");
          return { ...act.toObject(), post: wp ? { ...wp.toObject(), postType: "workerPost" } : null };
        }
        return { ...act.toObject(), post: null };
      }),
    );

    res.json(populated.filter((a) => a.post !== null));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

module.exports = {
  getUserById,
  searchUsers,
  updateCoordinates,
  updateLocation,
  updateSkills,
  updateAvailability,
  getActivity,
};
