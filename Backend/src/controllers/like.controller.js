const Like = require("../models/likes.model");
const foodModel = require("../models/food.model");

// ======================================================
// LIKE / UNLIKE FOOD
// ======================================================

const toggleLike = async (req, res) => {
  try {
    const userId = req.user._id;
    const { foodId } = req.params;

    if (!foodId) {
      return res.status(400).json({
        message: "foodId parameter is required",
      });
    }

    // Check food exists
    const food = await foodModel.findById(foodId);

    if (!food) {
      return res.status(404).json({
        message: "Food video not found",
      });
    }

    // Check whether this user already liked this food
    const existingLike = await Like.findOne({
      user: userId,
      food: foodId,
    });

    let isLiked;

    if (existingLike) {
      // ================================================
      // UNLIKE
      // ================================================

      await Like.deleteOne({
        _id: existingLike._id,
      });

      isLiked = false;

    } else {
      // ================================================
      // LIKE
      // ================================================

      await Like.create({
        user: userId,
        food: foodId,
      });

      isLiked = true;
    }

    // ================================================
    // GET TOTAL LIKE COUNT
    // ================================================

    const likeCount = await Like.countDocuments({
      food: foodId,
    });

    return res.status(200).json({
      success: true,
      isLiked,
      likeCount,
    });

  } catch (error) {

    console.error("Error toggling like:", error);

    return res.status(500).json({
      success: false,
      message: "Server error while processing like",
      error: error.message,
    });
  }
};

module.exports = {
  toggleLike,
};