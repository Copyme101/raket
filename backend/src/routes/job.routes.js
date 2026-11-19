const express = require("express");
const {
  createJob,
  getSuggestedJobs,
  searchJobs,
  listOpenJobs,
  getJobById,
  updateJobStatus,
} = require("../controllers/job.controller");
const { verifyToken } = require("../middleware/auth");

const router = express.Router();

router.post("/", verifyToken, createJob);
router.get("/suggested", verifyToken, getSuggestedJobs);
router.get("/search", verifyToken, searchJobs);
router.get("/", listOpenJobs);
router.get("/:id", getJobById);
router.put("/:id/status", verifyToken, updateJobStatus);

module.exports = router;
