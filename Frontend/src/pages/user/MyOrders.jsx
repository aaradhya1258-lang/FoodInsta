
import React, { useEffect, useState } from "react";
import api from "../../api";
import "../../styles/upgrade.css";

export default function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancellingId, setCancellingId] = useState(null);

  const loadOrders = async () => {
    try {
      setLoading(true);

      const response = await api.get("/orders");

      const data = response.data;

      setOrders(
        Array.isArray(data)
          ? data
          : data?.orders || data?.data || []
      );
    } catch (error) {
      console.error(
        "Load orders error:",
        error.response?.data || error.message
      );

      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const cancelOrder = async (id) => {
    if (!window.confirm("Are you sure you want to cancel this order?")) {
      return;
    }

    try {
      setCancellingId(id);

      await api.patch(`/orders/${id}/cancel`);

      await loadOrders();

      alert("Order cancelled successfully.");
    } catch (error) {
      console.error(
        "Cancel order error:",
        error.response?.data || error.message
      );

      alert(
        error.response?.data?.message ||
          "Unable to cancel the order."
      );
    } finally {
      setCancellingId(null);
    }
  };

  const statuses = [
    "pending",
    "confirmed",
    "preparing",
    "ready",
    "completed",
  ];

  if (loading) {
    return (
      <div className="upgrade-page">
        <div className="upgrade-card">
          Loading orders...
        </div>
      </div>
    );
  }

  return (
    <div className="upgrade-page">
      <div className="upgrade-head">
        <h1>My Orders</h1>

        <button onClick={loadOrders}>
          Refresh
        </button>
      </div>

      {!orders.length ? (
        <div className="upgrade-card">
          <h2>No orders yet.</h2>
          <p>Your orders will appear here.</p>
        </div>
      ) : (
        orders.map((order) => {
          const currentStatus = String(
            order.status || ""
          ).toLowerCase();

          const currentIndex = statuses.indexOf(currentStatus);

          return (
            <div
              className="upgrade-card order-card"
              key={order._id}
            >
              <div>
                <h3>
                  {order.foodPartner?.name || "Restaurant"}
                </h3>

                <p>
                  {order.createdAt
                    ? new Date(order.createdAt).toLocaleString(
                        "en-IN"
                      )
                    : "Date unavailable"}
                </p>
              </div>

              <span className={`status ${currentStatus}`}>
                {currentStatus || "Unknown"}
              </span>

              <p>
                {(order.foodItems || []).map((item, index) => (
                  <span key={item.food?._id || index}>
                    {item.food?.name || "Food Item"} ×{" "}
                    {item.quantity}
                    {" "}
                  </span>
                ))}
              </p>

              <h3>
                ₹
                {Number(order.totalAmount || 0).toFixed(2)}
              </h3>

              <div className="timeline">
                {statuses.map((status, index) => {
                  const isDone =
                    currentStatus !== "cancelled" &&
                    currentIndex >= index;

                  return (
                    <span
                      key={status}
                      className={isDone ? "done" : ""}
                    >
                      {status}
                    </span>
                  );
                })}
              </div>

              {currentStatus === "cancelled" && (
                <p>Order cancelled.</p>
              )}

              {currentStatus === "pending" && (
                <button
                  disabled={cancellingId === order._id}
                  onClick={() => cancelOrder(order._id)}
                >
                  {cancellingId === order._id
                    ? "Cancelling..."
                    : "Cancel Order"}
                </button>
              )}
            </div>
          );
        })
      )}
    </div>
  );
}
