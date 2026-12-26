import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api";
import "../../styles/notifications.css";

export default function Notifications() {
    const navigate = useNavigate();

    const [notifications, setNotifications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [markingId, setMarkingId] = useState(null);

    const loadNotifications = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await api.get("/notifications");

            setNotifications(
                response.data.notifications ||
                response.data.data ||
                []
            );
        } catch (error) {
            console.error(
                "Load notifications error:",
                error.response?.data || error.message
            );

            setError(
                error.response?.data?.message ||
                "Unable to load notifications."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadNotifications();
    }, []);

    const unreadCount = useMemo(() => {
        return notifications.filter(
            (notification) => !notification.read
        ).length;
    }, [notifications]);

    const markAsRead = async (notificationId) => {
        try {
            setMarkingId(notificationId);

            await api.put(
                `/notifications/${notificationId}/read`
            );

            setNotifications((previous) =>
                previous.map((notification) =>
                    notification._id === notificationId
                        ? {
                              ...notification,
                              read: true,
                          }
                        : notification
                )
            );
        } catch (error) {
            console.error(
                "Mark notification read error:",
                error.response?.data || error.message
            );

            alert(
                error.response?.data?.message ||
                "Unable to mark notification as read."
            );
        } finally {
            setMarkingId(null);
        }
    };

    const markAllAsRead = async () => {
        const unreadNotifications = notifications.filter(
            (notification) => !notification.read
        );

        if (!unreadNotifications.length) {
            return;
        }

        try {
            setMarkingId("all");

            await api.put("/notifications/read-all");

            setNotifications((previous) =>
                previous.map((notification) => ({
                    ...notification,
                    read: true,
                }))
            );
        } catch (error) {
            console.error(
                "Mark all notifications error:",
                error.response?.data || error.message
            );

            alert(
                error.response?.data?.message ||
                "Unable to mark all notifications as read."
            );
        } finally {
            setMarkingId(null);
        }
    };

    const formatDate = (date) => {
        if (!date) {
            return "";
        }

        const notificationDate = new Date(date);

        if (Number.isNaN(notificationDate.getTime())) {
            return "";
        }

        return notificationDate.toLocaleString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric",
            hour: "numeric",
            minute: "2-digit",
        });
    };

    const getNotificationIcon = (notification) => {
        const title = (
            notification.title ||
            ""
        ).toLowerCase();

        const message = (
            notification.message ||
            ""
        ).toLowerCase();

        const text = `${title} ${message}`;

        if (
            text.includes("order") ||
            text.includes("placed")
        ) {
            return "🛍️";
        }

        if (
            text.includes("payment") ||
            text.includes("paid")
        ) {
            return "💳";
        }

        if (
            text.includes("delivery") ||
            text.includes("delivered")
        ) {
            return "🚚";
        }

        if (
            text.includes("food") ||
            text.includes("meal")
        ) {
            return "🍔";
        }

        if (
            text.includes("review") ||
            text.includes("rating")
        ) {
            return "⭐";
        }

        return "🔔";
    };

    if (loading) {
        return (
            <div className="notifications-page">
                <div className="notifications-loading">
                    <div className="notifications-spinner"></div>

                    <h2>
                        Loading notifications...
                    </h2>

                    <p>
                        Please wait while we get your latest updates.
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="notifications-page">

            <div className="notifications-container">

                <header className="notifications-header">

                    <div className="notifications-heading">

                        <span className="notifications-eyebrow">
                            FOODIE
                        </span>

                        <h1>
                            Notifications
                        </h1>

                        <p>
                            Stay updated with your orders,
                            payments and account activity.
                        </p>

                    </div>

                    <div className="notifications-actions">

                        <button
                            className="refresh-notifications-btn"
                            onClick={loadNotifications}
                            disabled={loading}
                        >
                            ↻
                            <span>
                                Refresh
                            </span>
                        </button>

                        {unreadCount > 0 && (
                            <button
                                className="mark-all-btn"
                                onClick={markAllAsRead}
                                disabled={markingId === "all"}
                            >
                                {markingId === "all"
                                    ? "Marking..."
                                    : "Mark all as read"}
                            </button>
                        )}

                    </div>

                </header>

                {error && (
                    <div className="notifications-error">
                        <span>⚠️</span>

                        <div>
                            <strong>
                                Something went wrong
                            </strong>

                            <p>
                                {error}
                            </p>
                        </div>

                        <button
                            onClick={loadNotifications}
                        >
                            Try Again
                        </button>
                    </div>
                )}

                <div className="notifications-summary">

                    <div className="notification-summary-icon">
                        🔔
                    </div>

                    <div>
                        <strong>
                            {notifications.length}
                        </strong>

                        <span>
                            Total Notifications
                        </span>
                    </div>

                    <div className="notification-summary-divider"></div>

                    <div>
                        <strong className="unread-number">
                            {unreadCount}
                        </strong>

                        <span>
                            Unread
                        </span>
                    </div>

                </div>

                {notifications.length === 0 ? (
                    <div className="empty-notifications">

                        <div className="empty-notification-icon">
                            🔔
                        </div>

                        <h2>
                            No notifications yet
                        </h2>

                        <p>
                            When you receive updates about your
                            orders, payments or account activity,
                            they will appear here.
                        </p>

                        <button
                            className="notifications-primary-btn"
                            onClick={() => navigate("/")}
                        >
                            Continue Browsing
                        </button>

                    </div>
                ) : (
                    <div className="notifications-list">

                        {notifications.map((notification) => (

                            <div
                                key={notification._id}
                                className={`notification-card ${
                                    notification.read
                                        ? "notification-read"
                                        : "notification-unread"
                                }`}
                                onClick={() => {
                                    if (!notification.read) {
                                        markAsRead(
                                            notification._id
                                        );
                                    }
                                }}
                            >

                                <div className="notification-icon">
                                    {getNotificationIcon(
                                        notification
                                    )}
                                </div>

                                <div className="notification-content">

                                    <div className="notification-top">

                                        <h3>
                                            {notification.title ||
                                                "Notification"}
                                        </h3>

                                        {!notification.read && (
                                            <span className="unread-badge">
                                                NEW
                                            </span>
                                        )}

                                    </div>

                                    <p>
                                        {notification.message ||
                                            "You have a new notification."}
                                    </p>

                                    <span className="notification-date">
                                        {formatDate(
                                            notification.createdAt
                                        )}
                                    </span>

                                </div>

                                {!notification.read && (
                                    <button
                                        className="notification-read-btn"
                                        disabled={
                                            markingId ===
                                            notification._id
                                        }
                                        onClick={(event) => {
                                            event.stopPropagation();

                                            markAsRead(
                                                notification._id
                                            );
                                        }}
                                    >
                                        {markingId ===
                                        notification._id
                                            ? "..."
                                            : "Mark read"}
                                    </button>
                                )}

                            </div>

                        ))}

                    </div>
                )}

            </div>

        </div>
    );
}