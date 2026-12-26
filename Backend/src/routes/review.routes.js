const express = require("express");

const {
    createReview,
    getUserReviews,
    getFoodReviews,
} = require("../controllers/review.controller");

const {
    authUserMiddleware,
} = require("../middlewares/auth.middleware");

const router = express.Router();

// ==========================
// USER REVIEW ROUTES
// ==========================

// Create a review
router.post(
    "/",
    authUserMiddleware,
    createReview
);

// Get all reviews of logged-in user
router.get(
    "/",
    authUserMiddleware,
    getUserReviews
);

// Get reviews for a particular food
router.get(
    "/food/:foodId",
    getFoodReviews
);

module.exports = router;