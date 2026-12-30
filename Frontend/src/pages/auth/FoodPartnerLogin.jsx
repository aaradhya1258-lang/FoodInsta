import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const FoodPartnerLogin = () => {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setErrorMessage("");
    setLoading(true);

    const email = e.currentTarget.email.value;
    const password = e.currentTarget.password.value;

    console.log("Login data:", {
      email,
      password,
    });

    try {
      const response = await axios.post(
        "https://foodinsta-backend.onrender.com/api/auth/food-partner/login",
        {
          email,
          password,
        },
        {
          withCredentials: true,
        }
      );

      console.log("Login response:", response.data);

      // Login successful
      navigate("/create-food");
    } catch (error) {
      console.error("Login failed:", error);

      console.log("Status:", error.response?.status);
      console.log("Server response:", error.response?.data);

      setErrorMessage(
        error.response?.data?.message ||
          "Login failed. Please check your email and password."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #f3f4f6, #e0e7ff)",
        fontFamily: "Inter, sans-serif",
        padding: "20px",
      }}
    >
      <div
        style={{
          width: "400px",
          background: "linear-gradient(145deg, #f5f0ff, #eee7ff)",
          borderRadius: "24px",
          padding: "40px",
          textAlign: "center",
          border: "1px solid #ddd2ff",
          boxShadow:
            "0 25px 50px rgba(124, 58, 237, 0.18), 0 8px 20px rgba(0,0,0,0.08)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Top line */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "5px",
            background:
              "linear-gradient(90deg, #2563eb, #7c3aed, #2563eb)",
          }}
        />

        {/* Icon */}
        <div
          style={{
            width: "64px",
            height: "64px",
            margin: "0 auto 20px",
            borderRadius: "18px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "linear-gradient(135deg, #2563eb, #7c3aed)",
            color: "white",
            fontSize: "28px",
          }}
        >
          🍴
        </div>

        <h1
          style={{
            fontSize: "28px",
            fontWeight: "800",
            color: "#111827",
            marginBottom: "8px",
          }}
        >
          Partner Login
        </h1>

        <p
          style={{
            color: "#6b7280",
            marginBottom: "28px",
            fontSize: "14px",
            lineHeight: "1.6",
          }}
        >
          Welcome back! Manage your food business with ease.
        </p>

        <form onSubmit={handleSubmit}>
          {/* EMAIL */}
          <div
            style={{
              marginBottom: "20px",
              textAlign: "left",
            }}
          >
            <label
              htmlFor="email"
              style={{
                fontWeight: "600",
                color: "#374151",
                fontSize: "14px",
              }}
            >
              Email Address
            </label>

            <input
              id="email"
              name="email"
              type="email"
              placeholder="business@example.com"
              autoComplete="email"
              required
              style={{
                boxSizing: "border-box",
                width: "100%",
                padding: "13px 15px",
                borderRadius: "10px",
                border: "1px solid #d1d5db",
                marginTop: "8px",
                outline: "none",
                fontSize: "14px",
                backgroundColor: "#E5E5E5",
              }}
            />
          </div>

          {/* PASSWORD */}
          <div
            style={{
              marginBottom: "24px",
              textAlign: "left",
            }}
          >
            <label
              htmlFor="password"
              style={{
                fontWeight: "600",
                color: "#374151",
                fontSize: "14px",
              }}
            >
              Password
            </label>

            <input
              id="password"
              name="password"
              type="password"
              placeholder="Enter your password"
              autoComplete="current-password"
              required
              style={{
                boxSizing: "border-box",
                width: "100%",
                padding: "13px 15px",
                borderRadius: "10px",
                border: "1px solid #d1d5db",
                marginTop: "8px",
                outline: "none",
                fontSize: "14px",
                backgroundColor: "#E5E5E5",
              }}
            />
          </div>

          {/* ERROR MESSAGE */}
          {errorMessage && (
            <p
              style={{
                color: "#dc2626",
                backgroundColor: "#fee2e2",
                padding: "10px",
                borderRadius: "8px",
                marginBottom: "15px",
                fontSize: "14px",
              }}
            >
              {errorMessage}
            </p>
          )}

          {/* LOGIN BUTTON */}
          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              background: loading
                ? "#9ca3af"
                : "linear-gradient(135deg, #2563eb, #4f46e5)",
              color: "#fff",
              padding: "14px",
              borderRadius: "10px",
              border: "none",
              fontWeight: "700",
              fontSize: "15px",
              cursor: loading ? "not-allowed" : "pointer",
            }}
          >
            {loading ? "Signing In..." : "Sign In"}
          </button>
        </form>

        {/* REGISTER */}
        <div
          style={{
            marginTop: "26px",
            paddingTop: "20px",
            borderTop: "1px solid #e5e7eb",
            color: "#6b7280",
            fontSize: "14px",
          }}
        >
          New partner?{" "}
          <a
            href="/food-partner/register"
            style={{
              color: "#2563eb",
              fontWeight: "700",
              textDecoration: "none",
            }}
          >
            Create an account
          </a>
        </div>
      </div>
    </div>
  );
};

export default FoodPartnerLogin;