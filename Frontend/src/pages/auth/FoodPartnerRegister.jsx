import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const FoodPartnerRegister = () => {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setErrorMessage("");

    const businessName = e.currentTarget.businessName.value;
    const contactName = e.currentTarget.contactName.value;
    const phone = e.currentTarget.phone.value;
    const email = e.currentTarget.email.value;
    const password = e.currentTarget.password.value;
    const address = e.currentTarget.address.value;
    const profileImage = e.currentTarget.profileImage.value;

    console.log("Registration data:", {
      businessName,
      contactName,
      phone,
      email,
      password,
      address,
      profileImage,
    });

    try {
      const response = await axios.post(
        "https://foodinsta-backend.onrender.com/api/auth/food-partner/register",
        {
          name: businessName,
          contactName,
          phone,
          email,
          password,
          address,
          profileImage,
        },
        {
          withCredentials: true,
        }
      );

      console.log("Registration successful:", response.data);

      navigate("/create-food");
    } catch (error) {
      console.error("Registration failed:", error);

      setErrorMessage(
        error.response?.data?.message ||
          "Registration failed. Please check your details and try again."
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
        padding: "30px 20px",
        boxSizing: "border-box",
      }}
    >
      <div
        role="region"
        aria-labelledby="partner-register-title"
        style={{
          width: "100%",
          maxWidth: "560px",
          background: "linear-gradient(145deg, #f5f0ff, #eee7ff)",
          borderRadius: "24px",
          padding: "38px 42px",
          boxSizing: "border-box",
          position: "relative",
          overflow: "hidden",
          border: "1px solid #ddd2ff",
          boxShadow:
            "0 25px 55px rgba(124, 58, 237, 0.18), 0 8px 20px rgba(0, 0, 0, 0.08)",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "6px",
            background:
              "linear-gradient(90deg, #2563eb, #4f46e5, #7c3aed)",
          }}
        />

        <div
          style={{
            width: "64px",
            height: "64px",
            margin: "18px auto 18px",
            borderRadius: "18px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background:
              "linear-gradient(135deg, #2563eb, #4f46e5, #7c3aed)",
            boxShadow: "0 10px 25px rgba(79, 70, 229, 0.3)",
            fontSize: "29px",
          }}
        >
          🍴
        </div>

        <header style={{ textAlign: "center" }}>
          <h1
            id="partner-register-title"
            style={{
              fontSize: "30px",
              fontWeight: "800",
              color: "#111827",
              margin: "0 0 8px",
              letterSpacing: "-0.6px",
            }}
          >
            Partner Sign Up
          </h1>

          <p
            style={{
              color: "#64748b",
              fontSize: "16px",
              margin: "0 0 22px",
              lineHeight: "1.5",
            }}
          >
            Grow your business with our platform.
          </p>
        </header>

        <nav
          style={{
            textAlign: "center",
            marginBottom: "25px",
            fontSize: "14px",
            color: "#64748b",
          }}
        >
          <strong
            style={{
              fontWeight: "600",
              color: "#374151",
            }}
          >
            Switch:
          </strong>{" "}
          <Link
            to="/user/register"
            style={{
              color: "#2563eb",
              textDecoration: "none",
              fontWeight: "600",
            }}
          >
            User
          </Link>{" "}
          <span style={{ color: "#9ca3af" }}>•</span>{" "}
          <Link
            to="/food-partner/register"
            style={{
              color: "#4f46e5",
              textDecoration: "none",
              fontWeight: "700",
            }}
          >
            Food partner
          </Link>
        </nav>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: "17px" }}>
            <label htmlFor="businessName" style={labelStyle}>
              Business Name
            </label>

            <input
              id="businessName"
              name="businessName"
              type="text"
              placeholder="Tasty Bites"
              autoComplete="organization"
              required
              style={inputStyle}
            />
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "15px",
              marginBottom: "17px",
            }}
          >
            <div>
              <label htmlFor="contactName" style={labelStyle}>
                Contact Name
              </label>

              <input
                id="contactName"
                name="contactName"
                type="text"
                placeholder="Jane Doe"
                autoComplete="name"
                required
                style={inputStyle}
              />
            </div>

            <div>
              <label htmlFor="phone" style={labelStyle}>
                Phone
              </label>

              <input
                id="phone"
                name="phone"
                type="tel"
                placeholder="+1 555 123 4567"
                autoComplete="tel"
                required
                style={inputStyle}
              />
            </div>
          </div>

          <div style={{ marginBottom: "17px" }}>
            <label htmlFor="email" style={labelStyle}>
              Email
            </label>

            <input
              id="email"
              name="email"
              type="email"
              placeholder="business@example.com"
              autoComplete="email"
              required
              style={inputStyle}
            />
          </div>

          <div style={{ marginBottom: "17px" }}>
            <label htmlFor="password" style={labelStyle}>
              Password
            </label>

            <input
              id="password"
              name="password"
              type="password"
              placeholder="Create password"
              autoComplete="new-password"
              required
              style={inputStyle}
            />
          </div>

          <div style={{ marginBottom: "17px" }}>
            <label htmlFor="address" style={labelStyle}>
              Address
            </label>

            <input
              id="address"
              name="address"
              type="text"
              placeholder="123 Market Street"
              autoComplete="street-address"
              required
              style={inputStyle}
            />

            <p
              style={{
                margin: "6px 0 0",
                fontSize: "12px",
                color: "#7c8495",
              }}
            >
              Full address helps customers find you faster.
            </p>
          </div>

          <div style={{ marginBottom: "22px" }}>
            <label htmlFor="profileImage" style={labelStyle}>
              Choose Profile Photo
            </label>

            <select
              id="profileImage"
              name="profileImage"
              defaultValue="/photos/crave-corner.jpg"
              required
              style={{
                ...inputStyle,
                cursor: "pointer",
              }}
            >
              <option value="/photos/crave-corner.jpg">
                Crave Corner
              </option>

              <option value="/photos/burger.jpg">
                Burger
              </option>

              <option value="/photos/coldDrinks.jpg">
                Cold Drinks
              </option>

              <option value="/photos/pancakes.jpg">
                Pancakes
              </option>
            </select>
          </div>

          {errorMessage && (
            <div
              style={{
                marginBottom: "18px",
                padding: "12px 14px",
                borderRadius: "10px",
                backgroundColor: "#fee2e2",
                border: "1px solid #fecaca",
                color: "#b91c1c",
                fontSize: "14px",
                textAlign: "left",
              }}
            >
              {errorMessage}
            </div>
          )}

          <button
            className="auth-submit"
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              padding: "14px",
              border: "none",
              borderRadius: "10px",
              background: loading
                ? "#9ca3af"
                : "linear-gradient(135deg, #2563eb, #4f46e5)",
              color: "#ffffff",
              fontSize: "15px",
              fontWeight: "700",
              cursor: loading ? "not-allowed" : "pointer",
              boxShadow:
                "0 8px 20px rgba(37, 99, 235, 0.28)",
              transition: "all 0.25s ease",
            }}
          >
            {loading ? "Creating Account..." : "Create Partner Account"}
          </button>
        </form>

        <div
          style={{
            marginTop: "23px",
            paddingTop: "19px",
            borderTop: "1px solid rgba(124, 58, 237, 0.12)",
            textAlign: "center",
            color: "#64748b",
            fontSize: "14px",
          }}
        >
          Already a partner?{" "}
          <Link
            to="/food-partner/login"
            style={{
              color: "#2563eb",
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

const inputStyle = {
  boxSizing: "border-box",
  width: "100%",
  padding: "12px 14px",
  borderRadius: "10px",
  border: "1px solid #d5d3df",
  outline: "none",
  backgroundColor: "#E5E5E5",
  color: "#1f2937",
  fontSize: "14px",
  transition: "all 0.2s ease",
};

const labelStyle = {
  display: "block",
  fontWeight: "600",
  color: "#374151",
  fontSize: "14px",
  marginBottom: "7px",
};

export default FoodPartnerRegister;