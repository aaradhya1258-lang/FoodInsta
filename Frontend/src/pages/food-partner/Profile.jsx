import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../../api";
import "../../styles/profile.css";

const Profile = () => {
  const { id } = useParams();

  const [partner, setPartner] = useState(null);
  const [foodItems, setFoodItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const [orderingFood, setOrderingFood] = useState(null);
  const [cancellingOrder, setCancellingOrder] = useState(null);
  const [orderMessage, setOrderMessage] = useState("");
  const [placedOrders, setPlacedOrders] = useState({});

  useEffect(() => {
    let isMounted = true;

    const fetchData = async () => {
      try {
        if (!id) {
          throw new Error("Food partner ID is missing.");
        }

        const [partnerResponse, foodResponse] = await Promise.all([
          api.get(`/food-partner/${id}`),
          api.get(`/food?partnerId=${encodeURIComponent(id)}`),
        ]);

        const partnerData =
          partnerResponse.data.foodPartner ||
          partnerResponse.data;

        const foods = foodResponse.data.foodItems || [];

        if (!partnerData?._id) {
          throw new Error("Invalid food partner response.");
        }

        if (isMounted) {
          setPartner(partnerData);
          setFoodItems(Array.isArray(foods) ? foods : []);
        }
      } catch (error) {
        console.error(
          "Profile fetch error:",
          error.response?.data || error.message
        );

        if (isMounted) {
          setPartner(null);
          setFoodItems([]);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchData();

    return () => {
      isMounted = false;
    };
  }, [id]);

  const handleOrder = async (food) => {
    try {
      setOrderingFood(food._id);
      setOrderMessage("");

      const response = await api.post("/orders", {
        foodPartner: id,
        foodItems: [
          {
            food: food._id,
            quantity: 1,
          },
        ],
        paymentMethod: "cod",
      });

      const createdOrder = response.data.order;

      if (createdOrder?._id) {
        setPlacedOrders((previousOrders) => ({
          ...previousOrders,
          [food._id]: createdOrder._id,
        }));
      }

      setOrderMessage(
        `Order placed successfully for ${food.name}!`
      );
    } catch (error) {
      console.error(
        "Order Error:",
        error.response?.data || error.message
      );

      setOrderMessage(
        error.response?.data?.message ||
        "Unable to place order."
      );
    } finally {
      setOrderingFood(null);
    }
  };

  const handleCancelOrder = async (foodId) => {
    const orderId = placedOrders[foodId];

    if (!orderId) return;

    try {
      setCancellingOrder(orderId);
      setOrderMessage("");

      await api.patch(`/orders/${orderId}/cancel`);

      setPlacedOrders((previousOrders) => {
        const updatedOrders = { ...previousOrders };
        delete updatedOrders[foodId];
        return updatedOrders;
      });

      setOrderMessage("Order cancelled successfully.");
    } catch (error) {
      console.error(
        "Cancel Order Error:",
        error.response?.data || error.message
      );

      setOrderMessage(
        error.response?.data?.message ||
        "Unable to cancel order."
      );
    } finally {
      setCancellingOrder(null);
    }
  };

  if (loading) {
    return (
      <div className="profile-page">
        <p className="profile-empty">
          Loading store profile...
        </p>
      </div>
    );
  }

  if (!partner) {
    return (
      <div className="profile-page">
        <p className="profile-empty">
          Store profile not found.
        </p>
      </div>
    );
  }

  return (
    <div className="profile-page">
      <div className="profile-header">
        <div className="profile-meta">
          <div className="profile-avatar">
            <img
              src={partner.profileImage}
              alt={partner.name || "Food Partner"}
              className="profile-avatar-img"
            />
          </div>

          <div className="profile-info">
            <h1 className="profile-business">
              {partner.name || "Food Partner"}
            </h1>

            <p className="profile-address">
              {partner.address || "Address not available"}
            </p>
          </div>
        </div>

        <div className="profile-stats">
          <div className="profile-stat">
            <span className="profile-stat-label">
              Total meals
            </span>
            <span className="profile-stat-value">
              {partner.totalMeals ?? 0}
            </span>
          </div>

          <div className="profile-stat">
            <span className="profile-stat-label">
              Customers served
            </span>
            <span className="profile-stat-value">
              {partner.customersServed ?? 0}
            </span>
          </div>
        </div>
      </div>

      {orderMessage && (
        <p className="order-message" role="status">
          {orderMessage}
        </p>
      )}

      {foodItems.length > 0 ? (
        <div className="profile-grid">
          {foodItems.map((food) => {
            const orderId = placedOrders[food._id];

            const isOrdering = orderingFood === food._id;
            const isCancelling = cancellingOrder === orderId;

            return (
              <div
                key={food._id}
                className="profile-grid-item"
              >
                {food.video && (
                  <video
                    className="profile-grid-video"
                    src={food.video}
                    controls
                    playsInline
                    preload="metadata"
                  />
                )}

                <div className="profile-food-info">
                  <h3>{food.name || "Food Item"}</h3>

                  <p>
                    {food.description ||
                      "No description available."}
                  </p>

                  <p className="food-price">
                    ₹{Number(food.price || 0).toFixed(2)}
                  </p>

                  <div className="food-order-actions">
                    {!orderId && (
                      <button
                        className="order-now-btn"
                        onClick={() => handleOrder(food)}
                        disabled={isOrdering}
                      >
                        {isOrdering
                          ? "Placing Order..."
                          : "Order Now"}
                      </button>
                    )}

                    {orderId && (
                      <button
                        className="cancel-order-btn"
                        onClick={() =>
                          handleCancelOrder(food._id)
                        }
                        disabled={isCancelling}
                      >
                        {isCancelling
                          ? "Cancelling..."
                          : "Cancel Order"}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <p className="profile-empty">
          No food item available.
        </p>
      )}
    </div>
  );
};

export default Profile;