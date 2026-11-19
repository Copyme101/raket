const express = require("express");
const {
  getUserById,
  searchUsers,
  updateCoordinates,
  updateLocation,
  updateSkills,
  updateAvailability,
  getActivity,
} = require("../controllers/user.controller");
const { verifyToken } = require("../middleware/auth");

const router = express.Router();

router.get("/search", searchUsers);
router.put("/coordinates", verifyToken, updateCoordinates);
router.put("/location", verifyToken, updateLocation);
router.put("/skills", verifyToken, updateSkills);
router.put("/availability", verifyToken, updateAvailability);
router.get("/:userId/activity", getActivity);
router.get("/:id", getUserById);

module.exports = router;
