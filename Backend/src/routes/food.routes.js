const express = require("express");
const router = express.Router();
const multer = require("multer");

const foodController = require("../controllers/food.controller");
const likeController = require("../controllers/like.controller");
const commentController = require("../controllers/comment.controller");

// Destructure both user and partner auth middlewares
const {
  authUserMiddleware,
  authFoodPartnerMiddleware,
} = require("../middlewares/auth.middleware");

// ======================================================
// MULTER CONFIGURATION
// ======================================================

const upload = multer({
  dest: "uploads/videos/",
  limits: {
    fileSize: 100 * 1024 * 1024,
  },
});

// ======================================================
// GET ALL FOOD ITEMS (PUBLIC)
// ======================================================

router.get(
    "/",
    authUserMiddleware,
    foodController.getFoodItems
);

// ======================================================
// CREATE FOOD ITEM (FOOD PARTNER ONLY)
// ======================================================

router.post(
  "/",
  authFoodPartnerMiddleware,
  upload.single("video"),
  foodController.createFood
);

// ======================================================
// LIKE / UNLIKE FOOD ITEM (USER ONLY)
// POST /api/food/:foodId/like
// ======================================================

router.post("/:foodId/like", authUserMiddleware, likeController.toggleLike);

// ======================================================
// COMMENTS ROUTES
// ======================================================

// GET COMMENTS FOR A VIDEO (PUBLIC)
router.get("/:foodId/comments", commentController.getComments);

// POST A COMMENT (USER ONLY)
router.post("/:foodId/comments", authUserMiddleware, commentController.addComment);

router.delete(
    "/:foodId/comments/:commentId",
    authUserMiddleware,
    commentController.deleteComment
);

module.exports = router;