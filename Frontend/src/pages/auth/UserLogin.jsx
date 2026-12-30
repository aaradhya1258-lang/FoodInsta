import React from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const UserLogin = () => {
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const email = e.target.email.value;
    const password = e.target.password.value;

    const response = await axios.post(
      "https://foodinsta-backend.onrender.com/api/auth/user/login",
      {
        email,
        password,
      },
      { withCredentials: true }
    );

    console.log(response.data);

    navigate("/"); // Redirect to home after login
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #f3f4f6, #fff1e6)",
        fontFamily: "Inter, sans-serif",
        padding: "30px 20px",
        boxSizing: "border-box",
      }}
    >
      {/* LOGIN CARD */}
      <div
        role="region"
        aria-labelledby="user-login-title"
        style={{
          width: "100%",
          maxWidth: "440px",
          background: "linear-gradient(145deg, #fff7ed, #ffedd5)",
          borderRadius: "24px",
          padding: "42px",
          boxSizing: "border-box",
          position: "relative",
          overflow: "hidden",

          border: "1px solid #fed7aa",

          boxShadow:
            "0 25px 55px rgba(234, 88, 12, 0.18), 0 8px 20px rgba(0, 0, 0, 0.08)",

          transition: "all 0.3s ease",
        }}
      >
        {/* TOP ORANGE LINE */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "6px",
            background:
              "linear-gradient(90deg, #f97316, #ea580c, #fb923c)",
          }}
        />

        {/* FOOD LOGO */}
        <div
          style={{
            width: "68px",
            height: "68px",
            margin: "18px auto 20px",
            borderRadius: "20px",

            display: "flex",
            alignItems: "center",
            justifyContent: "center",

            background:
              "linear-gradient(135deg, #f97316, #ea580c)",

            boxShadow:
              "0 10px 25px rgba(234, 88, 12, 0.3)",

            fontSize: "32px",
          }}
        >
          🍔
        </div>

        {/* HEADER */}
        <header
          style={{
            textAlign: "center",
          }}
        >
          <h1
            id="user-login-title"
            style={{
              fontSize: "30px",
              fontWeight: "800",
              color: "#1f2937",
              margin: "0 0 8px",
              letterSpacing: "-0.6px",
            }}
          >
            Welcome Back
          </h1>

          <p
            style={{
              color: "#78716c",
              fontSize: "16px",
              margin: "0 0 30px",
              lineHeight: "1.5",
            }}
          >
            Sign in to continue your food journey.
          </p>
        </header>

        {/* FORM */}
        <form onSubmit={handleSubmit} noValidate>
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
                display: "block",
                fontWeight: "600",
                color: "#3f3f46",
                fontSize: "14px",
                marginBottom: "8px",
              }}
            >
              Email
            </label>

            <input
              id="email"
              name="email"
              type="email"
              placeholder="you@example.com"
              autoComplete="email"
              style={{
                boxSizing: "border-box",
                width: "100%",
                padding: "13px 15px",
                borderRadius: "10px",
                border: "1px solid #fdba74",
                outline: "none",
                backgroundColor: "#E5E5E5",
                color: "#292524",
                fontSize: "14px",
                transition: "all 0.2s ease",
              }}
              onFocus={(e) => {
                e.target.style.border = "1px solid #f97316";
                e.target.style.backgroundColor = "#ffffff";
                e.target.style.boxShadow =
                  "0 0 0 3px rgba(249, 115, 22, 0.12)";
              }}
              onBlur={(e) => {
                e.target.style.border = "1px solid #fdba74";
                e.target.style.backgroundColor = "#fffaf5";
                e.target.style.boxShadow = "none";
              }}
            />
          </div>

          {/* PASSWORD */}
          <div
            style={{
              marginBottom: "25px",
              textAlign: "left",
            }}
          >
            <label
              htmlFor="password"
              style={{
                display: "block",
                fontWeight: "600",
                color: "#3f3f46",
                fontSize: "14px",
                marginBottom: "8px",
              }}
            >
              Password
            </label>

            <input
              id="password"
              name="password"
              type="password"
              placeholder="••••••••"
              autoComplete="current-password"
              style={{
                boxSizing: "border-box",
                width: "100%",
                padding: "13px 15px",
                borderRadius: "10px",
                border: "1px solid #fdba74",
                outline: "none",
                backgroundColor: "#E5E5E5",
                color: "#292524",
                fontSize: "14px",
                transition: "all 0.2s ease",
              }}
              onFocus={(e) => {
                e.target.style.border = "1px solid #f97316";
                e.target.style.backgroundColor = "#ffffff";
                e.target.style.boxShadow =
                  "0 0 0 3px rgba(249, 115, 22, 0.12)";
              }}
              onBlur={(e) => {
                e.target.style.border = "1px solid #fdba74";
                e.target.style.backgroundColor = "#fffaf5";
                e.target.style.boxShadow = "none";
              }}
            />
          </div>

          {/* SIGN IN BUTTON */}
          <button
            type="submit"
            style={{
              width: "100%",
              padding: "14px",
              border: "none",
              borderRadius: "10px",

              background:
                "linear-gradient(135deg, #f97316, #ea580c)",

              color: "#ffffff",
              fontSize: "15px",
              fontWeight: "700",
              cursor: "pointer",

              boxShadow:
                "0 8px 20px rgba(234, 88, 12, 0.28)",

              transition: "all 0.25s ease",
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = "translateY(-2px)";
              e.currentTarget.style.boxShadow =
                "0 12px 25px rgba(234, 88, 12, 0.38)";
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow =
                "0 8px 20px rgba(234, 88, 12, 0.28)";
            }}
          >
            Sign In
          </button>
        </form>

        {/* REGISTER LINK */}
        <div
          style={{
            marginTop: "25px",
            paddingTop: "20px",
            borderTop: "1px solid rgba(234, 88, 12, 0.15)",
            textAlign: "center",
            color: "#78716c",
            fontSize: "14px",
          }}
        >
          New here?{" "}
          <a
            href="/user/register"
            style={{
              color: "#ea580c",
              fontWeight: "700",
              textDecoration: "none",
            }}
          >
            Create account
          </a>
        </div>
      </div>
    </div>
  );
};

export default UserLogin;