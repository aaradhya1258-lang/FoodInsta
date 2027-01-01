
const express = require("express");
const router = express.Router();

const {
  getSavedVideos,
  addSavedVideo,
  removeSavedVideo,
} = require("../controllers/save.controller");

const {
  authUserMiddleware,
} = require("../middlewares/auth.middleware");

// ======================================================
// GET SAVED VIDEOS
// GET /api/save
// ======================================================

router.get(
  "/",
  authUserMiddleware,
  getSavedVideos
);

// ======================================================
// ADD SAVED VIDEO
// POST /api/save
// ======================================================

router.post(
  "/",
  authUserMiddleware,
  addSavedVideo
);

// ======================================================
// REMOVE SAVED VIDEO
// DELETE /api/save/:foodId
// ======================================================

router.delete(
  "/:foodId",
  authUserMiddleware,
  removeSavedVideo
);

module.exports = router;
