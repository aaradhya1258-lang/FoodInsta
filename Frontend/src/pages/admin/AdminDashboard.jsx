import React, { useEffect, useState } from "react";
import api from "../../api";
import "../../styles/admin.css";

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [partners, setPartners] = useState([]);
  const [users, setUsers] = useState([]);
  const [orders, setOrders] = useState([]);
  const [tab, setTab] = useState("overview");
  const [loading, setLoading] = useState(true);

  const load = async () => {
    try {
      setLoading(true);

      const [dashboardRes, partnersRes, usersRes, ordersRes] =
        await Promise.all([
          api.get("/admin/dashboard"),
          api.get("/admin/partners"),
          api.get("/admin/users"),
          api.get("/admin/orders"),
        ]);

      setStats(dashboardRes.data.stats || {});
      setPartners(partnersRes.data.partners || []);
      setUsers(usersRes.data.users || []);
      setOrders(ordersRes.data.orders || []);
    } catch (error) {
      console.error("Admin dashboard error:", error);

      alert(
        error.response?.data?.message ||
          "Unable to load admin dashboard"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const togglePartner = async (id) => {
    try {
      await api.patch(`/admin/partners/${id}/toggle`);
      await load();
    } catch (error) {
      alert(
        error.response?.data?.message ||
          "Unable to update partner status"
      );
    }
  };

  const formatDate = (date) => {
    if (!date) return "—";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const formatCurrency = (amount) => {
    return `₹${Number(amount || 0).toLocaleString("en-IN")}`;
  };

  const getInitial = (name) => {
    if (!name) return "U";
    return name.charAt(0).toUpperCase();
  };

  const getStatusClass = (status) => {
    if (!status) return "status-default";

    const value = status.toLowerCase();

    if (["completed", "paid", "active"].includes(value)) {
      return "status-success";
    }

    if (
      ["pending", "preparing", "confirmed", "ready"].includes(value)
    ) {
      return "status-warning";
    }

    if (["cancelled", "failed", "disabled"].includes(value)) {
      return "status-danger";
    }

    return "status-default";
  };

  if (loading) {
    return (
      <div className="admin-loading-page">
        <div className="admin-loader"></div>
        <h2>Loading Admin Dashboard</h2>
        <p>Please wait...</p>
      </div>
    );
  }

  return (
    <div className="admin-page">

      {/* =========================================
          TOP HEADER
      ========================================= */}

      <header className="admin-header">

        <div className="admin-brand">

          <div className="admin-logo">
            🍴
          </div>

          <div>
            <p className="admin-label">
              FOODIE MANAGEMENT
            </p>

            <h1>
              Admin Dashboard
            </h1>

            <p className="admin-subtitle">
              Manage users, food partners and orders
            </p>
          </div>

        </div>

        <button
          className="admin-refresh-btn"
          onClick={load}
        >
          <span>↻</span>
          Refresh
        </button>

      </header>

      {/* =========================================
          NAVIGATION
      ========================================= */}

      <div className="admin-tabs">

        {[
          {
            id: "overview",
            label: "Overview",
            icon: "📊",
          },
          {
            id: "users",
            label: "Users",
            icon: "👥",
          },
          {
            id: "partners",
            label: "Partners",
            icon: "🏪",
          },
          {
            id: "orders",
            label: "Orders",
            icon: "🛒",
          },
        ].map((item) => (
          <button
            key={item.id}
            className={
              tab === item.id
                ? "admin-tab active"
                : "admin-tab"
            }
            onClick={() => setTab(item.id)}
          >
            <span>{item.icon}</span>
            {item.label}
          </button>
        ))}

      </div>

      {/* =========================================
          OVERVIEW
      ========================================= */}

      {tab === "overview" && (
        <div className="admin-content">

          <div className="section-heading-admin">
            <div>
              <h2>Overview</h2>
              <p>
                Here's what's happening in your Foodie platform.
              </p>
            </div>
          </div>

          <div className="stats-grid">

            {stats &&
              Object.entries(stats).map(([key, value], index) => {

                const icons = [
                  "👥",
                  "🏪",
                  "🛒",
                  "💰",
                  "📦",
                  "⭐",
                ];

                const titles = {
                  users: "Total Users",
                  partners: "Food Partners",
                  orders: "Total Orders",
                  revenue: "Total Revenue",
                  completedOrders: "Completed Orders",
                  pendingOrders: "Pending Orders",
                };

                const title =
                  titles[key] ||
                  key
                    .replace(/([A-Z])/g, " $1")
                    .replace(/^./, (str) =>
                      str.toUpperCase()
                    );

                const isRevenue =
                  key.toLowerCase().includes("revenue") ||
                  key.toLowerCase().includes("amount");

                return (
                  <div
                    className="admin-stat-card"
                    key={key}
                  >

                    <div className="stat-top">

                      <div className="stat-icon">
                        {icons[index % icons.length]}
                      </div>

                      <span className="stat-menu">
                        •••
                      </span>

                    </div>

                    <p className="stat-title">
                      {title}
                    </p>

                    <h3>
                      {isRevenue
                        ? formatCurrency(value)
                        : Number(value || 0).toLocaleString(
                            "en-IN"
                          )}
                    </h3>

                  </div>
                );
              })}

          </div>

          {/* Quick information */}

          <div className="admin-overview-grid">

            <div className="admin-info-card">

              <div className="info-card-icon purple">
                👥
              </div>

              <div>
                <h3>
                  Users
                </h3>

                <p>
                  Registered customers using Foodie.
                </p>

                <strong>
                  {users.length} users
                </strong>
              </div>

            </div>

            <div className="admin-info-card">

              <div className="info-card-icon orange">
                🏪
              </div>

              <div>
                <h3>
                  Food Partners
                </h3>

                <p>
                  Restaurants and food partners.
                </p>

                <strong>
                  {partners.length} partners
                </strong>
              </div>

            </div>

            <div className="admin-info-card">

              <div className="info-card-icon green">
                🛒
              </div>

              <div>
                <h3>
                  Orders
                </h3>

                <p>
                  Orders placed through Foodie.
                </p>

                <strong>
                  {orders.length} orders
                </strong>
              </div>

            </div>

          </div>

        </div>
      )}

      {/* =========================================
          USERS
      ========================================= */}

      {tab === "users" && (
        <div className="admin-content">

          <div className="section-heading-admin">

            <div>
              <h2>
                Users
              </h2>

              <p>
                Manage registered Foodie users.
              </p>
            </div>

            <div className="record-count">
              {users.length} users
            </div>

          </div>

          <div className="admin-table-card">

            <div className="table-scroll">

              <table className="admin-table">

                <thead>
                  <tr>
                    <th>User</th>
                    <th>Email</th>
                    <th>Joined</th>
                  </tr>
                </thead>

                <tbody>

                  {users.length === 0 ? (
                    <tr>
                      <td
                        colSpan="3"
                        className="empty-table"
                      >
                        No users found
                      </td>
                    </tr>
                  ) : (
                    users.map((user, index) => (

                      <tr
                        key={user._id || index}
                      >

                        <td>

                          <div className="table-user">

                            <div className="user-avatar">
                              {getInitial(
                                user.fullName ||
                                  user.name
                              )}
                            </div>

                            <div>
                              <strong>
                                {user.fullName ||
                                  user.name ||
                                  "User"}
                              </strong>

                              <small>
                                Customer
                              </small>
                            </div>

                          </div>

                        </td>

                        <td>
                          {user.email || "—"}
                        </td>

                        <td>
                          {formatDate(
                            user.createdAt
                          )}
                        </td>

                      </tr>

                    ))
                  )}

                </tbody>

              </table>

            </div>

          </div>

        </div>
      )}

      {/* =========================================
          PARTNERS
      ========================================= */}

      {tab === "partners" && (
        <div className="admin-content">

          <div className="section-heading-admin">

            <div>
              <h2>
                Food Partners
              </h2>

              <p>
                Manage restaurants and food partners.
              </p>
            </div>

            <div className="record-count">
              {partners.length} partners
            </div>

          </div>

          <div className="admin-table-card">

            <div className="table-scroll">

              <table className="admin-table">

                <thead>
                  <tr>
                    <th>Partner</th>
                    <th>Email</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>

                  {partners.length === 0 ? (
                    <tr>
                      <td
                        colSpan="4"
                        className="empty-table"
                      >
                        No food partners found
                      </td>
                    </tr>
                  ) : (
                    partners.map((partner, index) => (

                      <tr
                        key={
                          partner._id || index
                        }
                      >

                        <td>

                          <div className="table-user">

                            <div className="partner-avatar">
                              🏪
                            </div>

                            <div>

                              <strong>
                                {partner.name ||
                                  partner.contactName ||
                                  "Food Partner"}
                              </strong>

                              <small>
                                Food Partner
                              </small>

                            </div>

                          </div>

                        </td>

                        <td>
                          {partner.email || "—"}
                        </td>

                        <td>

                          <span
                            className={`status-badge ${
                              partner.isActive
                                ? "status-success"
                                : "status-danger"
                            }`}
                          >
                            <span className="status-dot"></span>

                            {partner.isActive
                              ? "Active"
                              : "Disabled"}
                          </span>

                        </td>

                        <td>

                          <button
                            className={
                              partner.isActive
                                ? "action-btn danger"
                                : "action-btn success"
                            }
                            onClick={() =>
                              togglePartner(
                                partner._id
                              )
                            }
                          >
                            {partner.isActive
                              ? "Disable"
                              : "Enable"}
                          </button>

                        </td>

                      </tr>

                    ))
                  )}

                </tbody>

              </table>

            </div>

          </div>

        </div>
      )}

      {/* =========================================
          ORDERS
      ========================================= */}

      {tab === "orders" && (
        <div className="admin-content">

          <div className="section-heading-admin">

            <div>
              <h2>
                Orders
              </h2>

              <p>
                View all orders placed on Foodie.
              </p>
            </div>

            <div className="record-count">
              {orders.length} orders
            </div>

          </div>

          <div className="admin-table-card">

            <div className="table-scroll">

              <table className="admin-table">

                <thead>
                  <tr>
                    <th>Customer</th>
                    <th>Food Partner</th>
                    <th>Amount</th>
                    <th>Status</th>
                    <th>Date</th>
                  </tr>
                </thead>

                <tbody>

                  {orders.length === 0 ? (
                    <tr>
                      <td
                        colSpan="5"
                        className="empty-table"
                      >
                        No orders found
                      </td>
                    </tr>
                  ) : (
                    orders.map((order, index) => (

                      <tr
                        key={
                          order._id || index
                        }
                      >

                        <td>

                          <div className="table-user">

                            <div className="user-avatar">
                              {getInitial(
                                order.user?.fullName ||
                                  order.user?.name
                              )}
                            </div>

                            <div>

                              <strong>
                                {order.user?.fullName ||
                                  order.user?.name ||
                                  "Customer"}
                              </strong>

                              <small>
                                Customer
                              </small>

                            </div>

                          </div>

                        </td>

                        <td>
                          {order.foodPartner?.name ||
                            "—"}
                        </td>

                        <td className="amount-cell">
                          {formatCurrency(
                            order.totalAmount
                          )}
                        </td>

                        <td>

                          <span
                            className={`status-badge ${getStatusClass(
                              order.status
                            )}`}
                          >
                            <span className="status-dot"></span>

                            {order.status ||
                              "Unknown"}
                          </span>

                        </td>

                        <td>
                          {formatDate(
                            order.createdAt
                          )}
                        </td>

                      </tr>

                    ))
                  )}

                </tbody>

              </table>

            </div>

          </div>

        </div>
      )}

    </div>
  );
}