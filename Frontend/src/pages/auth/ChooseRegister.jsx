import React from "react";
import { Link } from "react-router-dom";

const Register = () => {
  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "30px 20px",
        boxSizing: "border-box",
        background:
          "linear-gradient(135deg, #f8fafc 0%, #eef2f7 50%, #e9edf3 100%)",
        fontFamily:
          '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif',
        overflow: "hidden",
      }}
    >
      {/* Main Card */}
      <div
        style={{
          width: "100%",
          maxWidth: "650px",
          background: "#ffffff",
          borderRadius: "24px",
          padding: "45px",
          boxSizing: "border-box",
          border: "1px solid #e2e8f0",
          boxShadow: "0 20px 50px rgba(15, 23, 42, 0.10)",
        }}
      >
        {/* Logo + Heading */}
        <div
          style={{
            textAlign: "center",
            marginBottom: "35px",
          }}
        >
          {/* Burger + Knife/Fork Logo */}
          <div
            style={{
              width: "72px",
              height: "72px",
              margin: "0 auto 18px",
              borderRadius: "20px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background:
                "linear-gradient(135deg, #ff6b35 0%, #ff3d00 100%)",
              boxShadow: "0 12px 25px rgba(255, 107, 53, 0.25)",
              position: "relative",
            }}
          >
            <span
              style={{
                fontSize: "36px",
                lineHeight: 1,
                transform: "translateX(-2px)",
              }}
            >
              🍔
            </span>

            <span
              style={{
                position: "absolute",
                right: "7px",
                bottom: "8px",
                fontSize: "23px",
                lineHeight: 1,
                transform: "rotate(-15deg)",
              }}
            >
              🍴
            </span>
          </div>

          <h1
            style={{
              margin: "0 0 10px",
              fontSize: "40px",
              fontWeight: "800",
              letterSpacing: "-1px",
              color: "#111827",
            }}
          >
            Register
          </h1>

          <p
            style={{
              margin: 0,
              fontSize: "17px",
              color: "#64748b",
              lineHeight: "1.5",
            }}
          >
            Pick how you want to join the platform.
          </p>
        </div>

        {/* Normal User Registration */}
        <Link
          to="/user/register"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            padding: "20px",
            marginBottom: "15px",
            boxSizing: "border-box",
            borderRadius: "16px",
            border: "1px solid #fed7c8",
            background: "#fff8f5",
            textDecoration: "none",
            transition: "all 0.25s ease",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-3px)";
            e.currentTarget.style.boxShadow =
              "0 10px 25px rgba(255, 107, 53, 0.12)";
            e.currentTarget.style.borderColor = "#ffad91";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "none";
            e.currentTarget.style.borderColor = "#fed7c8";
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "15px",
            }}
          >
            <div
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "14px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "#ff6b35",
                fontSize: "22px",
              }}
            >
              👤
            </div>

            <div>
              <div
                style={{
                  color: "#111827",
                  fontSize: "17px",
                  fontWeight: "700",
                  marginBottom: "4px",
                }}
              >
                Register as normal user
              </div>

              <div
                style={{
                  color: "#64748b",
                  fontSize: "13px",
                }}
              >
                Explore food and discover new places
              </div>
            </div>
          </div>

          <span
            style={{
              color: "#ff6b35",
              fontSize: "25px",
              fontWeight: "500",
            }}
          >
            →
          </span>
        </Link>

        {/* Food Partner Registration */}
        <Link
          to="/food-partner/register"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            padding: "20px",
            boxSizing: "border-box",
            borderRadius: "16px",
            border: "1px solid #dbe2ff",
            background: "#f7f8ff",
            textDecoration: "none",
            transition: "all 0.25s ease",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-3px)";
            e.currentTarget.style.boxShadow =
              "0 10px 25px rgba(79, 70, 229, 0.12)";
            e.currentTarget.style.borderColor = "#aab5ff";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "none";
            e.currentTarget.style.borderColor = "#dbe2ff";
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "15px",
            }}
          >
            <div
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "14px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "#4f46e5",
                fontSize: "22px",
              }}
            >
              🏪
            </div>

            <div>
              <div
                style={{
                  color: "#111827",
                  fontSize: "17px",
                  fontWeight: "700",
                  marginBottom: "4px",
                }}
              >
                Register as food partner
              </div>

              <div
                style={{
                  color: "#64748b",
                  fontSize: "13px",
                }}
              >
                Grow your restaurant and reach customers
              </div>
            </div>
          </div>

          <span
            style={{
              color: "#4f46e5",
              fontSize: "25px",
              fontWeight: "500",
            }}
          >
            →
          </span>
        </Link>

        {/* Divider */}
        <div
          style={{
            width: "100%",
            height: "1px",
            background: "#e5e7eb",
            margin: "32px 0 24px",
          }}
        />

        {/* Login Options */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "14px",
            textAlign: "center",
          }}
        >
          {/* User Login */}
          <div
            style={{
              fontSize: "15px",
              color: "#64748b",
            }}
          >
            Already have a User Account?{" "}
            <Link
              to="/user/login"
              style={{
                color: "#2563eb",
                fontWeight: "700",
                textDecoration: "none",
              }}
            >
              User Login
            </Link>
          </div>

          {/* Partner Login */}
          <div
            style={{
              fontSize: "15px",
              color: "#64748b",
            }}
          >
            Already have a Partner Account?{" "}
            <Link
              to="/food-partner/login"
              style={{
                color: "#4f46e5",
                fontWeight: "700",
                textDecoration: "none",
              }}
            >
              Partner Login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;