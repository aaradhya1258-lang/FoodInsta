const reviewModel = require("../models/review.model");
const orderModel = require("../models/order.model");

async function createReview(req, res) {
  try {
    const { orderId, foodId, rating, text } = req.body;

    if (!orderId || !foodId || !rating) {
      return res.status(400).json({
        message: "Order ID, food ID and rating are required",
      });
    }

    if (rating < 1 || rating > 5) {
      return res.status(400).json({
        message: "Rating must be between 1 and 5",
      });
    }

    const order = await orderModel.findOne({
      _id: orderId,
      user: req.user._id,
      status: "completed",
    });

    if (!order) {
      return res.status(403).json({
        message: "Review is allowed after completed orders only",
      });
    }

    const foodExistsInOrder = order.foodItems.some(
      (item) => String(item.food) === String(foodId)
    );

    if (!foodExistsInOrder) {
      return res.status(400).json({
        message: "Food was not in this order",
      });
    }

    const existingReview = await reviewModel.findOne({
      user: req.user._id,
      order: orderId,
      food: foodId,
    });

    if (existingReview) {
      return res.status(409).json({
        message: "You have already reviewed this food",
      });
    }

    const review = await reviewModel.create({
      user: req.user._id,
      food: foodId,
      foodPartner: order.foodPartner,
      order: orderId,
      rating,
      text,
    });

    return res.status(201).json({
      message: "Review created successfully",
      review,
    });
  } catch (error) {
    console.error("Create Review Error:", error);

    return res.status(500).json({
      message: "Failed to create review",
      error: error.message,
    });
  }
}

async function getUserReviews(req, res) {
  try {
    const reviews = await reviewModel
      .find({
        user: req.user._id,
      })
      .populate("food", "name video description price")
      .populate("foodPartner", "name profileImage address")
      .populate("order")
      .sort({
        createdAt: -1,
      })
      .lean();

    return res.status(200).json({
      message: "User reviews fetched successfully",
      reviews,
    });
  } catch (error) {
    console.error("Get User Reviews Error:", error);

    return res.status(500).json({
      message: "Failed to fetch user reviews",
      error: error.message,
    });
  }
}

async function getFoodReviews(req, res) {
  try {
    const reviews = await reviewModel
      .find({
        food: req.params.foodId,
      })
      .populate("user", "fullName")
      .sort({
        createdAt: -1,
      })
      .lean();

    const averageRating = reviews.length
      ? reviews.reduce(
          (total, review) => total + review.rating,
          0
        ) / reviews.length
      : 0;

    return res.status(200).json({
      averageRating: Number(averageRating.toFixed(1)),
      count: reviews.length,
      reviews,
    });
  } catch (error) {
    console.error("Get Food Reviews Error:", error);

    return res.status(500).json({
      message: "Failed to fetch reviews",
      error: error.message,
    });
  }
}

module.exports = {
  createReview,
  getUserReviews,
  getFoodReviews,
};