import React, { useEffect, useState } from "react";
import axios from "axios";
import "../../styles/reviews.css";

const API = "https://foodinsta-backend.onrender.com";

const Reviews = () => {
  const [orders, setOrders] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [selectedOrder, setSelectedOrder] = useState(null);
  const [selectedFood, setSelectedFood] = useState(null);

  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  useEffect(() => {
    loadReviewsPage();
  }, []);

  const getAuthConfig = () => {
    const token =
      localStorage.getItem("token") ||
      localStorage.getItem("userToken") ||
      localStorage.getItem("authToken");

    const config = {
      withCredentials: true,
    };

    if (token) {
      config.headers = {
        Authorization: `Bearer ${token}`,
      };
    }

    return config;
  };

  const loadReviewsPage = async () => {
    try {
      setLoading(true);

      const config = getAuthConfig();

      const [ordersResponse, reviewsResponse] = await Promise.all([
        axios.get(`${API}/api/orders`, config),
        axios.get(`${API}/api/reviews`, config),
      ]);

      console.log("ORDERS API RESPONSE:", ordersResponse.data);
      console.log("REVIEWS API RESPONSE:", reviewsResponse.data);

      const orderData = Array.isArray(ordersResponse.data)
        ? ordersResponse.data
        : ordersResponse.data?.orders || [];

      const reviewData = Array.isArray(reviewsResponse.data)
        ? reviewsResponse.data
        : reviewsResponse.data?.reviews || [];

      setOrders(orderData);
      setReviews(reviewData);

      console.log("ALL ORDERS:", orderData);

      console.log(
        "COMPLETED ORDERS:",
        orderData.filter(
          (order) => order.status?.toLowerCase() === "completed"
        )
      );
    } catch (error) {
      console.error(
        "Reviews page error:",
        error.response?.data || error.message
      );

      setOrders([]);
      setReviews([]);
    } finally {
      setLoading(false);
    }
  };

  const isOrderReviewed = (orderId, foodId = null) => {
    return reviews.some((review) => {
      const reviewOrderId =
        review.order?._id ||
        review.order?.id ||
        review.order;

      const reviewFoodId =
        review.food?._id ||
        review.food?.id ||
        review.food;

      const orderMatches =
        String(reviewOrderId) === String(orderId);

      if (!foodId) {
        return orderMatches;
      }

      return (
        orderMatches &&
        String(reviewFoodId) === String(foodId)
      );
    });
  };

  const completedOrders = orders.filter(
    (order) =>
      String(order.status || "").toLowerCase() === "completed"
  );

  const getOrderItems = (order) => {
    if (Array.isArray(order.foodItems)) {
      return order.foodItems;
    }

    if (Array.isArray(order.items)) {
      return order.items;
    }

    return [];
  };

  const getFoodId = (item) => {
    if (item.food?._id) {
      return item.food._id;
    }

    if (item.food?.id) {
      return item.food.id;
    }

    if (typeof item.food === "string") {
      return item.food;
    }

    if (item._id) {
      return item._id;
    }

    return null;
  };

  const getFoodName = (item) => {
    if (item.food?.name) {
      return item.food.name;
    }

    if (item.name) {
      return item.name;
    }

    return "Food Item";
  };

  const getFoodImage = (item) => {
    if (item.food?.image) {
      return item.food.image;
    }

    if (item.food?.video) {
      return item.food.video;
    }

    if (item.image) {
      return item.image;
    }

    return "";
  };

  const getPartnerName = (order) => {
    if (order.foodPartner?.name) {
      return order.foodPartner.name;
    }

    if (order.foodPartner?.businessName) {
      return order.foodPartner.businessName;
    }

    if (order.foodPartnerName) {
      return order.foodPartnerName;
    }

    return "Food Partner";
  };

  const handleOpenReview = (order, foodItem) => {
    const foodId = getFoodId(foodItem);

    if (!foodId) {
      alert("Food ID could not be found.");
      return;
    }

    setSelectedOrder(order);
    setSelectedFood(foodItem);

    setRating(5);
    setComment("");
  };

  const handleCloseReview = () => {
    if (submitting) {
      return;
    }

    setSelectedOrder(null);
    setSelectedFood(null);
    setRating(5);
    setComment("");
  };

  const handleSubmitReview = async (event) => {
    event.preventDefault();

    if (!selectedOrder) {
      return;
    }

    if (!selectedFood) {
      alert("Please select a food item.");
      return;
    }

    if (!comment.trim()) {
      alert("Please write a review.");
      return;
    }

    const foodId = getFoodId(selectedFood);

    if (!foodId) {
      alert("Food ID is missing.");
      return;
    }

    try {
      setSubmitting(true);

      const config = getAuthConfig();

      console.log("Submitting review:", {
        orderId: selectedOrder._id,
        foodId: foodId,
        rating: rating,
        text: comment.trim(),
      });

      await axios.post(
        `${API}/api/reviews`,
        {
          orderId: selectedOrder._id,
          foodId: foodId,
          rating: rating,
          text: comment.trim(),
        },
        config
      );

      alert("Review submitted successfully.");

      setSelectedOrder(null);
      setSelectedFood(null);
      setRating(5);
      setComment("");

      await loadReviewsPage();
    } catch (error) {
      console.error(
        "Submit review error:",
        error.response?.data || error.message
      );

      alert(
        error.response?.data?.message ||
          "Unable to submit review. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="reviews-page">
        <div className="reviews-loading">
          <div className="reviews-spinner"></div>

          <h2>Loading Reviews</h2>

          <p>Please wait...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="reviews-page">
      <div className="reviews-container">

        <div className="reviews-header">
          <div>
            <p className="reviews-small-title">
              FOODIE
            </p>

            <h1>Reviews</h1>

            <p className="reviews-subtitle">
              Share your experience with the food you ordered.
            </p>
          </div>

          <div className="reviews-count">
            <strong>{reviews.length}</strong>

            <span>Total Reviews</span>
          </div>
        </div>

        <section className="reviews-section">

          <div className="reviews-section-header">
            <div>
              <h2>Completed Orders</h2>

              <p>
                Review the food you have already received.
              </p>
            </div>
          </div>

          {completedOrders.length === 0 ? (
            <div className="reviews-empty">

              <div className="reviews-empty-icon">
                ⭐
              </div>

              <h2>No completed orders</h2>

              <p>
                Once you complete an order, you will be
                able to share your experience here.
              </p>

            </div>
          ) : (
            <div className="review-orders">

              {completedOrders.map((order) => {

                const items = getOrderItems(order);

                return (
                  <div
                    className="review-order-card"
                    key={order._id}
                  >

                    <div className="review-order-top">

                      <div>
                        <p className="review-order-label">
                          ORDER
                        </p>

                        <h3>
                          #
                          {String(order._id || "")
                            .slice(-8)
                            .toUpperCase()}
                        </h3>

                        <p className="review-partner">
                          {getPartnerName(order)}
                        </p>
                      </div>

                      <div className="completed-badge">
                        ✓ Completed
                      </div>

                    </div>

                    <div className="review-food-list">

                      {items.length === 0 ? (
                        <div className="review-food-item">

                          <div className="review-food-placeholder">
                            🍽️
                          </div>

                          <div>
                            <strong>
                              Order Items
                            </strong>

                            <p>
                              Completed food order
                            </p>
                          </div>

                        </div>
                      ) : (
                        items.map((item, index) => {

                          const foodId =
                            getFoodId(item);

                          const image =
                            getFoodImage(item);

                          const reviewed =
                            foodId &&
                            isOrderReviewed(
                              order._id,
                              foodId
                            );

                          return (
                            <div
                              className="review-food-item"
                              key={
                                item._id ||
                                foodId ||
                                `${order._id}-${index}`
                              }
                            >

                              {image ? (
                                <img
                                  src={image}
                                  alt={getFoodName(item)}
                                  className="review-food-image"
                                />
                              ) : (
                                <div className="review-food-placeholder">
                                  🍽️
                                </div>
                              )}

                              <div className="review-food-info">

                                <strong>
                                  {getFoodName(item)}
                                </strong>

                                <p>
                                  Quantity:{" "}
                                  {item.quantity || 1}
                                </p>

                              </div>

                              {reviewed ? (
                                <div className="already-reviewed">
                                  ✓ Reviewed
                                </div>
                              ) : (
                                <button
                                  className="write-review-btn"
                                  onClick={() =>
                                    handleOpenReview(
                                      order,
                                      item
                                    )
                                  }
                                >
                                  ⭐ Review
                                </button>
                              )}

                            </div>
                          );
                        })
                      )}

                    </div>

                    <div className="review-order-bottom">

                      <div className="review-order-total">
                        <span>Total</span>

                        <strong>
                          ₹
                          {Number(
                            order.totalAmount || 0
                          )}
                        </strong>
                      </div>

                    </div>

                  </div>
                );
              })}

            </div>
          )}

        </section>

        {reviews.length > 0 && (
          <section className="my-reviews-section">

            <div className="reviews-section-header">

              <div>
                <h2>My Reviews</h2>

                <p>
                  Your previously submitted reviews.
                </p>
              </div>

            </div>

            <div className="my-reviews-list">

              {reviews.map((review, index) => (

                <div
                  className="my-review-card"
                  key={review._id || index}
                >

                  <div className="my-review-top">

                    <div className="stars">
                      {"★".repeat(
                        Number(review.rating || 0)
                      )}

                      {"☆".repeat(
                        Math.max(
                          0,
                          5 -
                            Number(
                              review.rating || 0
                            )
                        )
                      )}
                    </div>

                    <span className="review-date">
                      {review.createdAt
                        ? new Date(
                            review.createdAt
                          ).toLocaleDateString()
                        : ""}
                    </span>

                  </div>

                  <p className="my-review-comment">
                    {review.text ||
                      review.comment ||
                      "No comment added."}
                  </p>

                </div>

              ))}

            </div>

          </section>
        )}

      </div>

      {selectedOrder && selectedFood && (

        <div
          className="review-modal-overlay"
          onClick={handleCloseReview}
        >

          <div
            className="review-modal"
            onClick={(event) =>
              event.stopPropagation()
            }
          >

            <div className="review-modal-header">

              <div>

                <p>
                  SHARE YOUR EXPERIENCE
                </p>

                <h2>
                  Write a Review
                </h2>

                <strong>
                  {getFoodName(selectedFood)}
                </strong>

              </div>

              <button
                className="review-close-btn"
                onClick={handleCloseReview}
                disabled={submitting}
              >
                ×
              </button>

            </div>

            <form onSubmit={handleSubmitReview}>

              <div className="rating-section">

                <label>
                  Your Rating
                </label>

                <div className="rating-stars">

                  {[1, 2, 3, 4, 5].map(
                    (star) => (

                      <button
                        type="button"
                        key={star}
                        className={
                          star <= rating
                            ? "rating-star active"
                            : "rating-star"
                        }
                        onClick={() =>
                          setRating(star)
                        }
                      >
                        ★
                      </button>

                    )
                  )}

                </div>

                <span className="rating-text">
                  {rating} out of 5
                </span>

              </div>

              <div className="review-input-group">

                <label htmlFor="review-comment">
                  Your Review
                </label>

                <textarea
                  id="review-comment"
                  value={comment}
                  onChange={(event) =>
                    setComment(
                      event.target.value
                    )
                  }
                  placeholder="Tell us about your food and experience..."
                  rows="5"
                  maxLength="500"
                  disabled={submitting}
                />

                <span className="character-count">
                  {comment.length}/500
                </span>

              </div>

              <button
                type="submit"
                className="submit-review-btn"
                disabled={submitting}
              >
                {submitting
                  ? "Submitting..."
                  : "Submit Review"}
              </button>

            </form>

          </div>

        </div>

      )}

    </div>
  );
};

export default Reviews;