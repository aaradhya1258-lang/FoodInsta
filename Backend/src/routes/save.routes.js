const express = require("express");
const router = express.Router();

const {
  getSavedVideos,
  addSavedVideo,
  removeSavedVideo,
} = require("../controllers/save.controller");

// Destructure directly from exports object
const { authUserMiddleware } = require("../middlewares/auth.middleware");

// ================================================
// ROUTES
// ================================================

router.get("/", authUserMiddleware, getSavedVideos);
router.post("/", authUserMiddleware, addSavedVideo);
router.delete("/:foodId", authUserMiddleware, removeSavedVideo);

module.exports = router;