import React from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const UserRegister = () => {
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const firstName = e.target.firstName.value;
    const lastName = e.target.lastName.value;
    const email = e.target.email.value;
    const password = e.target.password.value;

    const response = await axios.post(
      "https://foodinsta-backend.onrender.com/api/auth/user/register",
      {
        fullName: firstName + " " + lastName,
        email,
        password,
      },
      {
        withCredentials: true,
      }
    );

    console.log(response.data);

    navigate("/");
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
      {/* REGISTER CARD */}
      <div
        role="region"
        aria-labelledby="user-register-title"
        style={{
          width: "100%",
          maxWidth: "500px",
          background: "linear-gradient(145deg, #fff7ed, #ffedd5)",
          borderRadius: "24px",
          padding: "40px",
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
            margin: "18px auto 18px",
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
            id="user-register-title"
            style={{
              fontSize: "30px",
              fontWeight: "800",
              color: "#1f2937",
              margin: "0 0 8px",
              letterSpacing: "-0.6px",
            }}
          >
            Create Your Account
          </h1>

          <p
            style={{
              color: "#78716c",
              fontSize: "15px",
              margin: "0 0 22px",
              lineHeight: "1.5",
            }}
          >
            Join to explore and enjoy delicious meals.
          </p>
        </header>

        {/* SWITCH */}
        <nav
          style={{
            textAlign: "center",
            marginBottom: "24px",
            fontSize: "14px",
            color: "#78716c",
          }}
        >
          <strong
            style={{
              fontWeight: "600",
              color: "#3f3f46",
            }}
          >
            Switch:
          </strong>{" "}
          <Link
            to="/user/register"
            style={{
              color: "#ea580c",
              fontWeight: "700",
              textDecoration: "none",
            }}
          >
            User
          </Link>{" "}
          <span style={{ color: "#a8a29e" }}>•</span>{" "}
          <Link
            to="/food-partner/register"
            style={{
              color: "#f97316",
              fontWeight: "600",
              textDecoration: "none",
            }}
          >
            Food partner
          </Link>
        </nav>

        {/* FORM */}
        <form onSubmit={handleSubmit} noValidate>
          {/* FIRST + LAST NAME */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "15px",
              marginBottom: "18px",
            }}
          >
            <div>
              <label
                htmlFor="firstName"
                style={{
                  display: "block",
                  fontWeight: "600",
                  color: "#3f3f46",
                  fontSize: "14px",
                  marginBottom: "7px",
                }}
              >
                First Name
              </label>

              <input
                id="firstName"
                name="firstName"
                placeholder="Jane"
                autoComplete="given-name"
                style={{backgroundColor: "#E5E5E5",}}
              />
            </div>

            <div>
              <label
                htmlFor="lastName"
                style={{
                  display: "block",
                  fontWeight: "600",
                  color: "#3f3f46",
                  fontSize: "14px",
                  marginBottom: "7px",
                }}
              >
                Last Name
              </label>

              <input
                id="lastName"
                name="lastName"
                placeholder="Doe"
                autoComplete="family-name"
                style={{backgroundColor: "#E5E5E5",}}
              />
            </div>
          </div>

          {/* EMAIL */}
          <div style={{ marginBottom: "18px" }}>
            <label
              htmlFor="email"
              style={{
                display: "block",
                fontWeight: "600",
                color: "#3f3f46",
                fontSize: "14px",
                marginBottom: "7px",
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
              style={{backgroundColor: "#E5E5E5",}}
            />
          </div>

          {/* PASSWORD */}
          <div style={{ marginBottom: "24px" }}>
            <label
              htmlFor="password"
              style={{
                display: "block",
                fontWeight: "600",
                color: "#3f3f46",
                fontSize: "14px",
                marginBottom: "7px",
              }}
            >
              Password
            </label>

            <input
              id="password"
              name="password"
              type="password"
              placeholder="••••••••"
              autoComplete="new-password"
              style={{backgroundColor: "#E5E5E5",}}
            />
          </div>

          {/* SIGN UP BUTTON */}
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
            Sign Up
          </button>
        </form>

        {/* LOGIN LINK */}
        <div
          style={{
            marginTop: "24px",
            paddingTop: "19px",
            borderTop: "1px solid rgba(234, 88, 12, 0.15)",
            textAlign: "center",
            color: "#78716c",
            fontSize: "14px",
          }}
        >
          Already have an account?{" "}
          <Link
            to="/user/login"
            style={{
              color: "#ea580c",
              fontWeight: "700",
              textDecoration: "none",
            }}
          >
            Sign in
          </Link>
        </div>
      </div>
    </div>
  );
};

/* INPUT STYLE */
const inputStyle = {
  boxSizing: "border-box",
  width: "100%",
  padding: "12px 14px",
  borderRadius: "10px",
  border: "1px solid #fdba74",
  outline: "none",
  backgroundColor: "#fffaf5",
  color: "#292524",
  fontSize: "14px",
  transition: "all 0.2s ease",
};

export default UserRegister;