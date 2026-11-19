const express = require("express");
const {
  createWorkerPost,
  getSuggestedWorkerPosts,
  searchWorkerPosts,
  listOpenWorkerPosts,
  getWorkerPostById,
  updateWorkerPostStatus,
} = require("../controllers/workerPost.controller");
const { verifyToken } = require("../middleware/auth");

const router = express.Router();

router.post("/", verifyToken, createWorkerPost);
router.get("/suggested", verifyToken, getSuggestedWorkerPosts);
router.get("/search", verifyToken, searchWorkerPosts);
router.get("/", listOpenWorkerPosts);
router.get("/:id", getWorkerPostById);
router.put("/:id/status", verifyToken, updateWorkerPostStatus);

module.exports = router;
