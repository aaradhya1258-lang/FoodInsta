
const express = require("express");
const router = express.Router();
const multer = require("multer");

const foodController = require("../controllers/food.controller");
const likeController = require("../controllers/like.controller");
const commentController = require("../controllers/comment.controller");

const {
  authUserMiddleware,
  authFoodPartnerMiddleware,
} = require("../middlewares/auth.middleware");

// MULTER CONFIGURATION
const upload = multer({
  dest: "uploads/videos/",
  limits: {
    fileSize: 100 * 1024 * 1024,
  },
});

// GET ALL FOOD ITEMS (PUBLIC)
router.get("/", foodController.getFoodItems);

// CREATE FOOD ITEM (FOOD PARTNER ONLY)
router.post(
  "/",
  authFoodPartnerMiddleware,
  upload.single("video"),
  foodController.createFood
);

// LIKE / UNLIKE FOOD ITEM (USER ONLY)
router.post(
  "/:foodId/like",
  authUserMiddleware,
  likeController.toggleLike
);

// GET COMMENTS (PUBLIC)
router.get(
  "/:foodId/comments",
  commentController.getComments
);

// ADD COMMENT (USER ONLY)
router.post(
  "/:foodId/comments",
  authUserMiddleware,
  commentController.addComment
);

// DELETE COMMENT (USER ONLY)
router.delete(
  "/:foodId/comments/:commentId",
  authUserMiddleware,
  commentController.deleteComment
);

module.exports = router;
