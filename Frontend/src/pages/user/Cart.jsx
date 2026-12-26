import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api";
import "../../styles/upgrade.css";

export default function Cart() {
  const [cart, setCart] = useState({ items: [] });
  const [loading, setLoading] = useState(true);
  const [placing, setPlacing] = useState(false);

  const [address, setAddress] = useState({
    label: "Home",
    street: "",
    city: "",
    state: "",
    pincode: "",
    phone: "",
  });

  const nav = useNavigate();

  const load = async () => {
    try {
      const res = await api.get("/cart");

      setCart(res.data.cart || { items: [] });
    } catch (error) {
      console.error("Load cart error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const subtotal = useMemo(() => {
    return cart.items.reduce((sum, item) => {
      const price = Number(item.food?.price || 0);
      const quantity = Number(item.quantity || 0);

      return sum + price * quantity;
    }, 0);
  }, [cart]);

  const deliveryCharge = subtotal >= 500 ? 0 : 40;

  const grandTotal = subtotal + deliveryCharge;

  const totalMeals = cart.items.reduce(
    (sum, item) => sum + Number(item.quantity || 0),
    0
  );

  const update = async (foodId, quantity) => {
    try {
      if (quantity < 1) {
        await api.delete(`/cart/remove/${foodId}`);
      } else {
        await api.put(`/cart/update/${foodId}`, {
          quantity,
        });
      }

      await load();
    } catch (error) {
      console.error("Update cart error:", error);

      alert(
        error.response?.data?.message ||
          "Unable to update cart"
      );
    }
  };

  const checkout = async (method) => {
    if (!cart.items.length) {
      return;
    }

    if (
      !address.street ||
      !address.city ||
      !address.state ||
      !address.pincode ||
      !address.phone
    ) {
      alert("Please complete your delivery address.");
      return;
    }

    const partner = cart.items[0]?.food?.foodPartner?._id;

    if (!partner) {
      alert("Food partner information is missing.");
      return;
    }

    setPlacing(true);

    try {
      const res = await api.post("/orders", {
        foodPartner: partner,

        foodItems: cart.items.map((item) => ({
          food: item.food._id,
          quantity: item.quantity,
          price: item.food.price,
        })),

        deliveryAddress: address,

        paymentMethod: method,
      });

      alert(
        `Order placed successfully. Total ₹${res.data.order.totalAmount}`
      );

      nav("/orders");
    } catch (error) {
      console.error("Checkout error:", error);

      alert(
        error.response?.data?.message ||
          "Unable to place order"
      );
    } finally {
      setPlacing(false);
    }
  };

  if (loading) {
    return (
      <div className="upgrade-page cart-page">
        <div className="cart-loading">
          <div className="loading-spinner"></div>

          <h2>Loading your cart...</h2>

          <p>Please wait a moment.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="upgrade-page cart-page">

      {/* ================= HEADER ================= */}

      <div className="cart-header">

        <div>
          <p className="cart-small-title">
            FOODIE
          </p>

          <h1>My Cart</h1>

          <p className="cart-subtitle">
            Review your items and place your order.
          </p>
        </div>

        <button
          className="continue-btn"
          onClick={() => nav("/")}
        >
          ← Continue Browsing
        </button>

      </div>

      {/* ================= EMPTY CART ================= */}

      {!cart.items.length ? (

        <div className="empty-cart-card">

          <div className="empty-cart-icon">
            🛒
          </div>

          <h2>Your cart is empty</h2>

          <p>
            Discover delicious food from the reel
            feed and add your favourites to your cart.
          </p>

          <button
            className="primary-btn"
            onClick={() => nav("/")}
          >
            Explore Food
          </button>

        </div>

      ) : (

        <div className="cart-layout">

          {/* ================= LEFT SIDE ================= */}

          <div className="cart-left">

            {/* ================= CART ITEMS ================= */}

            <div className="section-card">

              <div className="section-heading">

                <div>
                  <h2>Your Items</h2>

                  <p>
                    {cart.items.length}{" "}
                    {cart.items.length === 1
                      ? "item"
                      : "items"}{" "}
                    in your cart
                  </p>
                </div>

                <span className="item-count">
                  {totalMeals} meals
                </span>

              </div>

              <div className="cart-list">

                {cart.items.map((item) => (

                  <div
                    className="cart-item"
                    key={item.food._id}
                  >

                    {/* Food image/video */}

                    <div className="food-image-wrapper">

                      {item.food.video ? (

                        <video
                          src={item.food.video}
                          className="food-image"
                          muted
                          autoPlay
                          loop
                          playsInline
                        />

                      ) : (

                        <div className="food-placeholder">
                          🍽️
                        </div>

                      )}

                    </div>

                    {/* Food details */}

                    <div className="food-details">

                      <h3>
                        {item.food.name}
                      </h3>

                      <p className="partner-name">
                        {item.food.foodPartner?.name ||
                          "Food Partner"}
                      </p>

                      <p className="food-description">
                        {item.food.description}
                      </p>

                      <div className="food-bottom">

                        <strong className="food-price">
                          ₹{item.food.price}
                        </strong>

                        {/* Quantity */}

                        <div className="quantity-box">

                          <button
                            type="button"
                            onClick={() =>
                              update(
                                item.food._id,
                                item.quantity - 1
                              )
                            }
                          >
                            −
                          </button>

                          <span>
                            {item.quantity}
                          </span>

                          <button
                            type="button"
                            onClick={() =>
                              update(
                                item.food._id,
                                item.quantity + 1
                              )
                            }
                          >
                            +
                          </button>

                        </div>

                        {/* Remove */}

                        <button
                          type="button"
                          className="remove-btn"
                          onClick={() =>
                            update(
                              item.food._id,
                              0
                            )
                          }
                        >
                          Remove
                        </button>

                      </div>

                    </div>

                    {/* Item total */}

                    <div className="item-total">

                      ₹
                      {Number(item.food.price || 0) *
                        Number(item.quantity || 0)}

                    </div>

                  </div>

                ))}

              </div>

            </div>

            {/* ================= DELIVERY ADDRESS ================= */}

            <div className="section-card">

              <div className="section-heading">

                <div>
                  <h2>Delivery Address</h2>

                  <p>
                    Where should we deliver your food?
                  </p>
                </div>

                <span className="address-icon">
                  📍
                </span>

              </div>

              <div className="form-grid">

                {/* Address label */}

                <div className="input-group">

                  <label>
                    Address Label
                  </label>

                  <input
                    type="text"
                    value={address.label}
                    placeholder="Home"
                    onChange={(e) =>
                      setAddress({
                        ...address,
                        label: e.target.value,
                      })
                    }
                  />

                </div>

                {/* Street */}

                <div className="input-group">

                  <label>
                    Street Address
                  </label>

                  <input
                    type="text"
                    value={address.street}
                    placeholder="Enter your street"
                    onChange={(e) =>
                      setAddress({
                        ...address,
                        street: e.target.value,
                      })
                    }
                  />

                </div>

                {/* City */}

                <div className="input-group">

                  <label>
                    City
                  </label>

                  <input
                    type="text"
                    value={address.city}
                    placeholder="Enter city"
                    onChange={(e) =>
                      setAddress({
                        ...address,
                        city: e.target.value,
                      })
                    }
                  />

                </div>

                {/* State */}

                <div className="input-group">

                  <label>
                    State
                  </label>

                  <input
                    type="text"
                    value={address.state}
                    placeholder="Enter state"
                    onChange={(e) =>
                      setAddress({
                        ...address,
                        state: e.target.value,
                      })
                    }
                  />

                </div>

                {/* Pincode */}

                <div className="input-group">

                  <label>
                    Pincode
                  </label>

                  <input
                    type="text"
                    value={address.pincode}
                    placeholder="Enter pincode"
                    maxLength="6"
                    inputMode="numeric"
                    onChange={(e) =>
                      setAddress({
                        ...address,
                        pincode: e.target.value,
                      })
                    }
                  />

                </div>

                {/* Phone */}

                <div className="input-group">

                  <label>
                    Phone Number
                  </label>

                  <input
                    type="text"
                    value={address.phone}
                    placeholder="Enter phone number"
                    maxLength="10"
                    inputMode="numeric"
                    onChange={(e) =>
                      setAddress({
                        ...address,
                        phone: e.target.value,
                      })
                    }
                  />

                </div>

              </div>

            </div>

          </div>

          {/* ================= RIGHT SIDE ================= */}

          <div className="cart-right">

            <div className="summary-card">

              {/* Summary heading */}

              <div className="summary-title">

                <div>
                  <h2>
                    Order Summary
                  </h2>

                  <p>
                    Review your order
                  </p>
                </div>

                <span className="summary-icon">
                  🧾
                </span>

              </div>

              {/* ================= SUBTOTAL ================= */}

              <div className="summary-row">

                <span>
                  Subtotal
                </span>

                <strong>
                  ₹{subtotal}
                </strong>

              </div>

              {/* ================= DELIVERY ================= */}

              <div className="summary-row">

                <span>
                  Delivery Fee
                </span>

                <strong
                  className={
                    deliveryCharge === 0
                      ? "free-text"
                      : ""
                  }
                >
                  {deliveryCharge === 0
                    ? "FREE"
                    : `₹${deliveryCharge}`}
                </strong>

              </div>

              {/* Free delivery message */}

              {deliveryCharge > 0 && (
                <div className="free-delivery-note">
                  🎉 Add ₹
                  {500 - subtotal}
                  {" "}more for FREE delivery
                </div>
              )}

              {/* Divider */}

              <div className="summary-divider"></div>

              {/* ================= TOTAL ================= */}

              <div className="total-row">

                <div>
                  <span>
                    Total
                  </span>

                  <small>
                    Including delivery charges
                  </small>
                </div>

                <strong>
                  ₹{grandTotal}
                </strong>

              </div>

              {/* ================= PAYMENT ================= */}

              <div className="payment-title">
                Choose Payment Method
              </div>

              {/* COD */}

              <button
                type="button"
                className="payment-btn cod-btn"
                disabled={placing}
                onClick={() =>
                  checkout("cod")
                }
              >

                <span className="payment-icon">
                  💵
                </span>

                <span className="payment-content">

                  <b>
                    Cash on Delivery
                  </b>

                  <small>
                    Pay when your order arrives
                  </small>

                </span>

                <span className="payment-arrow">
                  →
                </span>

              </button>

              {/* Online */}

              <button
                type="button"
                className="payment-btn online-btn"
                disabled={placing}
                onClick={() =>
                  checkout("online")
                }
              >

                <span className="payment-icon">
                  💳
                </span>

                <span className="payment-content">

                  <b>
                    Pay Online
                  </b>

                  <small>
                    Secure online payment
                  </small>

                </span>

                <span className="payment-arrow">
                  →
                </span>

              </button>

              {/* Processing */}

              {placing && (
                <div className="placing-order">
                  Processing your order...
                </div>
              )}

              {/* Security */}

              <div className="secure-note">
                🔒 Your order information is secure
              </div>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}