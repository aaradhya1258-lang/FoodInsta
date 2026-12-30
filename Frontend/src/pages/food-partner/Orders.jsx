import React, { useEffect, useState } from "react";
import axios from "axios";

import "../../styles/orders.css";

const STATUS_ORDER = [
    "pending",
    "confirmed",
    "preparing",
    "ready",
    "completed",
];

const STATUS_INFO = {
    pending: {
        label: "Pending",
        icon: "⏳",
        next: "confirmed",
        nextLabel: "Confirm Order",
    },

    confirmed: {
        label: "Confirmed",
        icon: "✓",
        next: "preparing",
        nextLabel: "Start Preparing",
    },

    preparing: {
        label: "Preparing",
        icon: "👨‍🍳",
        next: "ready",
        nextLabel: "Mark Ready",
    },

    ready: {
        label: "Ready",
        icon: "🍽️",
        next: "completed",
        nextLabel: "Complete Order",
    },

    completed: {
        label: "Completed",
        icon: "✓",
        next: null,
        nextLabel: null,
    },

    cancelled: {
        label: "Cancelled",
        icon: "✕",
        next: null,
        nextLabel: null,
    },
};

const Orders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [updatingId, setUpdatingId] = useState(null);
    const [filter, setFilter] = useState("all");
    const [error, setError] = useState("");

    const fetchOrders = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await axios.get(
                "https://foodinsta-backend.onrender.com/api/orders/partner",
                {
                    withCredentials: true,
                }
            );

            setOrders(response.data.orders || []);
        } catch (error) {
            console.error(
                "Fetch Orders Error:",
                error.response?.data || error.message
            );

            setError(
                error.response?.data?.message ||
                "Unable to load orders."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    const updateStatus = async (orderId, newStatus) => {
        try {
            setUpdatingId(orderId);

            const response = await axios.put(
                `https://foodinsta-backend.onrender.com/api/orders/${orderId}/status`,
                {
                    status: newStatus,
                },
                {
                    withCredentials: true,
                }
            );

            const updatedOrder = response.data.order;

            setOrders((previousOrders) =>
                previousOrders.map((order) =>
                    order._id === orderId
                        ? {
                              ...order,
                              ...updatedOrder,
                          }
                        : order
                )
            );
        } catch (error) {
            console.error(
                "Update Order Error:",
                error.response?.data || error.message
            );

            alert(
                error.response?.data?.message ||
                "Unable to update order."
            );
        } finally {
            setUpdatingId(null);
        }
    };

    const filteredOrders =
        filter === "all"
            ? orders
            : orders.filter(
                  (order) => order.status === filter
              );

    const countStatus = (status) => {
        return orders.filter(
            (order) => order.status === status
        ).length;
    };

    const formatDate = (date) => {
        if (!date) return "";

        return new Date(date).toLocaleString(
            "en-IN",
            {
                day: "numeric",
                month: "short",
                hour: "numeric",
                minute: "2-digit",
            }
        );
    };

    if (loading) {
        return (
            <div className="orders-page">
                <div className="orders-loading">
                    <div className="orders-spinner"></div>

                    <h2>
                        Loading orders...
                    </h2>

                    <p>
                        Getting your latest customer orders
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="orders-page">

            <div className="orders-header">
                <div>
                    <span className="orders-eyebrow">
                        FOOD PARTNER
                    </span>

                    <h1>
                        Order Dashboard
                    </h1>

                    <p>
                        Manage your customer orders
                        from one place.
                    </p>
                </div>

                <button
                    className="refresh-orders-btn"
                    onClick={fetchOrders}
                >
                    ↻
                    <span>
                        Refresh
                    </span>
                </button>
            </div>

            {error && (
                <div className="orders-error">
                    ⚠️
                    <span>
                        {error}
                    </span>
                </div>
            )}

            <div className="orders-summary">

                <div className="summary-card">
                    <div className="summary-icon">
                        📦
                    </div>

                    <div>
                        <span>
                            Total Orders
                        </span>

                        <strong>
                            {orders.length}
                        </strong>
                    </div>
                </div>

                <div className="summary-card pending-card">
                    <div className="summary-icon">
                        ⏳
                    </div>

                    <div>
                        <span>
                            Pending
                        </span>

                        <strong>
                            {countStatus("pending")}
                        </strong>
                    </div>
                </div>

                <div className="summary-card preparing-card">
                    <div className="summary-icon">
                        👨‍🍳
                    </div>

                    <div>
                        <span>
                            Preparing
                        </span>

                        <strong>
                            {countStatus("preparing")}
                        </strong>
                    </div>
                </div>

                <div className="summary-card completed-card">
                    <div className="summary-icon">
                        ✓
                    </div>

                    <div>
                        <span>
                            Completed
                        </span>

                        <strong>
                            {countStatus("completed")}
                        </strong>
                    </div>
                </div>

            </div>

            <div className="orders-toolbar">

                <div className="filter-buttons">

                    <button
                        className={
                            filter === "all"
                                ? "active"
                                : ""
                        }
                        onClick={() =>
                            setFilter("all")
                        }
                    >
                        All
                        <span>
                            {orders.length}
                        </span>
                    </button>

                    <button
                        className={
                            filter === "pending"
                                ? "active pending"
                                : ""
                        }
                        onClick={() =>
                            setFilter("pending")
                        }
                    >
                        Pending
                        <span>
                            {countStatus("pending")}
                        </span>
                    </button>

                    <button
                        className={
                            filter === "confirmed"
                                ? "active"
                                : ""
                        }
                        onClick={() =>
                            setFilter("confirmed")
                        }
                    >
                        Confirmed
                        <span>
                            {countStatus("confirmed")}
                        </span>
                    </button>

                    <button
                        className={
                            filter === "preparing"
                                ? "active"
                                : ""
                        }
                        onClick={() =>
                            setFilter("preparing")
                        }
                    >
                        Preparing
                        <span>
                            {countStatus("preparing")}
                        </span>
                    </button>

                    <button
                        className={
                            filter === "ready"
                                ? "active"
                                : ""
                        }
                        onClick={() =>
                            setFilter("ready")
                        }
                    >
                        Ready
                        <span>
                            {countStatus("ready")}
                        </span>
                    </button>

                    <button
                        className={
                            filter === "completed"
                                ? "active"
                                : ""
                        }
                        onClick={() =>
                            setFilter("completed")
                        }
                    >
                        Completed
                        <span>
                            {countStatus("completed")}
                        </span>
                    </button>

                    <button
                        className={
                            filter === "cancelled"
                                ? "active cancelled"
                                : ""
                        }
                        onClick={() =>
                            setFilter("cancelled")
                        }
                    >
                        Cancelled
                        <span>
                            {countStatus("cancelled")}
                        </span>
                    </button>

                </div>
            </div>

            {filteredOrders.length === 0 ? (
                <div className="orders-empty">

                    <div className="empty-icon">
                        🛍️
                    </div>

                    <h2>
                        No orders here
                    </h2>

                    <p>
                        {filter === "all"
                            ? "You don't have any customer orders yet."
                            : `There are no ${filter} orders right now.`
                        }
                    </p>

                </div>
            ) : (
                <div className="orders-list">

                    {filteredOrders.map((order) => {

                        const info =
                            STATUS_INFO[order.status] ||
                            STATUS_INFO.pending;

                        const currentIndex =
                            STATUS_ORDER.indexOf(
                                order.status
                            );

                        return (
                            <div
                                className={`order-card ${order.status}`}
                                key={order._id}
                            >

                                <div className="order-top">

                                    <div>
                                        <span className="order-number">
                                            ORDER #
                                            {order._id
                                                ?.slice(-6)
                                                .toUpperCase()}
                                        </span>

                                        <p className="order-date">
                                            {formatDate(
                                                order.createdAt
                                            )}
                                        </p>
                                    </div>

                                    <div
                                        className={`order-status ${order.status}`}
                                    >
                                        <span>
                                            {info.icon}
                                        </span>

                                        {info.label}
                                    </div>

                                </div>

                                <div className="customer-section">

                                    <div className="customer-avatar">
                                        {order.user?.fullName
                                            ?.charAt(0)
                                            ?.toUpperCase() || "U"}
                                    </div>

                                    <div>
                                        <span className="section-label">
                                            CUSTOMER
                                        </span>

                                        <h3>
                                            {order.user?.fullName ||
                                                "Customer"}
                                        </h3>

                                        <p>
                                            {order.user?.email ||
                                                "Email unavailable"}
                                        </p>
                                    </div>

                                </div>

                                <div className="food-section">

                                    <div className="section-heading">
                                        <span>
                                            ORDER ITEMS
                                        </span>

                                        <strong>
                                            {order.totalMeals}{" "}
                                            {order.totalMeals === 1
                                                ? "meal"
                                                : "meals"}
                                        </strong>
                                    </div>

                                    {order.foodItems?.map(
                                        (item, index) => (
                                            <div
                                                className="order-food"
                                                key={
                                                    item.food?._id ||
                                                    index
                                                }
                                            >

                                                <div className="food-thumbnail">

                                                    {item.food?.video ? (
                                                        <video
                                                            src={
                                                                item.food.video
                                                            }
                                                            muted
                                                            playsInline
                                                            preload="metadata"
                                                        />
                                                    ) : (
                                                        <span>
                                                            🍔
                                                        </span>
                                                    )}

                                                </div>

                                                <div className="food-details">

                                                    <h4>
                                                        {item.food?.name ||
                                                            "Food Item"}
                                                    </h4>

                                                    <p>
                                                        {item.food?.description ||
                                                            "No description"}
                                                    </p>

                                                    {order.status ===
                                                        "confirmed" && (
                                                        <p className="food-price">
                                                            ₹
                                                            {Number(
                                                                item.price ||
                                                                item.food?.price ||
                                                                0
                                                            ).toFixed(2)}
                                                            {" × "}
                                                            {item.quantity}
                                                        </p>
                                                    )}

                                                </div>

                                                <div className="food-quantity">
                                                    ×{item.quantity}
                                                </div>

                                            </div>
                                        )
                                    )}

                                    {order.status ===
                                        "confirmed" && (
                                        <div className="order-total">

                                            <span>
                                                Order Total
                                            </span>

                                            <strong>
                                                ₹
                                                {Number(
                                                    order.totalAmount || 0
                                                ).toFixed(2)}
                                            </strong>

                                        </div>
                                    )}

                                </div>

                                {order.status !==
                                    "cancelled" && (
                                    <div className="order-progress">

                                        {STATUS_ORDER.map(
                                            (status, index) => (
                                                <React.Fragment
                                                    key={status}
                                                >

                                                    <div
                                                        className={
                                                            index <=
                                                            currentIndex
                                                                ? "progress-step active"
                                                                : "progress-step"
                                                        }
                                                    >

                                                        <div className="progress-dot">

                                                            {index <
                                                            currentIndex
                                                                ? "✓"
                                                                : index ===
                                                                  currentIndex
                                                                ? info.icon
                                                                : ""}

                                                        </div>

                                                        <span>
                                                            {
                                                                STATUS_INFO[
                                                                    status
                                                                ].label
                                                            }
                                                        </span>

                                                    </div>

                                                    {index <
                                                        STATUS_ORDER.length -
                                                            1 && (
                                                        <div
                                                            className={
                                                                index <
                                                                currentIndex
                                                                    ? "progress-line active"
                                                                    : "progress-line"
                                                            }
                                                        />
                                                    )}

                                                </React.Fragment>
                                            )
                                        )}

                                    </div>
                                )}

                                {info.next && (
                                    <button
                                        className="order-action-btn"
                                        disabled={
                                            updatingId ===
                                            order._id
                                        }
                                        onClick={() =>
                                            updateStatus(
                                                order._id,
                                                info.next
                                            )
                                        }
                                    >

                                        {updatingId ===
                                        order._id ? (
                                            <>
                                                <span className="button-spinner"></span>
                                                Updating...
                                            </>
                                        ) : (
                                            <>
                                                {info.nextLabel}
                                                <span>
                                                    →
                                                </span>
                                            </>
                                        )}

                                    </button>
                                )}

                                {order.status ===
                                    "cancelled" && (
                                    <div className="cancelled-message">
                                        ✕
                                        <span>
                                            This order was cancelled by the customer
                                        </span>
                                    </div>
                                )}

                                {order.status ===
                                    "completed" && (
                                    <div className="completed-message">
                                        ✓
                                        <span>
                                            Order completed successfully
                                        </span>
                                    </div>
                                )}

                            </div>
                        );
                    })}

                </div>
            )}

        </div>
    );
};

export default Orders;