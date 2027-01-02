
import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api";
import "../../styles/upgrade.css";

export default function Cart() {
  const navigate = useNavigate();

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

  const loadCart = async () => {
    try {
      const response = await api.get("/cart");

      const items = response.data?.cart?.items || [];

      setCart({ ...response.data.cart, items });
    } catch (error) {
      console.error(
        "Load cart error:",
        error.response?.data || error.message
      );

      setCart({ items: [] });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCart();
  }, []);

  const items = cart.items || [];

  const subtotal = useMemo(
    () =>
      items.reduce(
        (sum, item) =>
          sum +
          Number(item.food?.price || 0) *
            Number(item.quantity || 0),
        0
      ),
    [items]
  );

  const deliveryCharge = subtotal >= 500 ? 0 : 40;
  const grandTotal = subtotal + deliveryCharge;

  const totalMeals = items.reduce(
    (sum, item) => sum + Number(item.quantity || 0),
    0
  );

  const updateQuantity = async (foodId, quantity) => {
    try {
      if (quantity < 1) {
        await api.delete(`/cart/remove/${foodId}`);
      } else {
        await api.put(`/cart/update/${foodId}`, { quantity });
      }

      await loadCart();
    } catch (error) {
      console.error(
        "Update cart error:",
        error.response?.data || error.message
      );

      alert(
        error.response?.data?.message ||
          "Unable to update cart."
      );
    }
  };

  const updateAddress = (field, value) => {
    setAddress((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const checkout = async (method) => {
    if (!items.length) {
      alert("Your cart is empty.");
      return;
    }

    const requiredFields = [
      "street",
      "city",
      "state",
      "pincode",
      "phone",
    ];

    const missingField = requiredFields.some(
      (field) => !String(address[field]).trim()
    );

    if (missingField) {
      alert("Please complete your delivery address.");
      return;
    }

    if (!/^\d{6}$/.test(address.pincode)) {
      alert("Please enter a valid 6-digit pincode.");
      return;
    }

    if (!/^\d{10}$/.test(address.phone)) {
      alert("Please enter a valid 10-digit phone number.");
      return;
    }

    const partner = items[0]?.food?.foodPartner?._id;

    if (!partner) {
      alert("Food partner information is missing.");
      return;
    }

    const differentPartner = items.some(
      (item) =>
        String(item.food?.foodPartner?._id) !==
        String(partner)
    );

    if (differentPartner) {
      alert("Please order from one food partner at a time.");
      return;
    }

    try {
      setPlacing(true);

      const response = await api.post("/orders", {
        foodPartner: partner,
        foodItems: items.map((item) => ({
          food: item.food._id,
          quantity: item.quantity,
          price: item.food.price,
        })),
        deliveryAddress: address,
        paymentMethod: method,
      });

      alert(
        `Order placed successfully. Total: ₹${response.data?.order?.totalAmount ?? grandTotal}`
      );

      navigate("/orders");
    } catch (error) {
      console.error(
        "Checkout error:",
        error.response?.data || error.message
      );

      alert(
        error.response?.data?.message ||
          "Unable to place your order."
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
      <div className="cart-header">
        <div>
          <p className="cart-small-title">FOODIE</p>
          <h1>My Cart</h1>
          <p className="cart-subtitle">
            Review your items and place your order.
          </p>
        </div>

        <button
          className="continue-btn"
          onClick={() => navigate("/")}
        >
          ← Continue Browsing
        </button>
      </div>

      {!items.length ? (
        <div className="empty-cart-card">
          <div className="empty-cart-icon">🛒</div>
          <h2>Your cart is empty</h2>
          <p>
            Discover delicious food and add your favourites
            to your cart.
          </p>

          <button
            className="primary-btn"
            onClick={() => navigate("/")}
          >
            Explore Food
          </button>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-left">
            <div className="section-card">
              <div className="section-heading">
                <div>
                  <h2>Your Items</h2>
                  <p>
                    {items.length}{" "}
                    {items.length === 1 ? "item" : "items"} in
                    your cart
                  </p>
                </div>

                <span className="item-count">
                  {totalMeals} meals
                </span>
              </div>

              <div className="cart-list">
                {items.map((item, index) => (
                  <div
                    className="cart-item"
                    key={item.food?._id || index}
                  >
                    <div className="food-image-wrapper">
                      {item.food?.video ? (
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

                    <div className="food-details">
                      <h3>{item.food?.name || "Food Item"}</h3>

                      <p className="partner-name">
                        {item.food?.foodPartner?.name ||
                          "Food Partner"}
                      </p>

                      <p className="food-description">
                        {item.food?.description || ""}
                      </p>

                      <div className="food-bottom">
                        <strong className="food-price">
                          ₹{item.food?.price || 0}
                        </strong>

                        <div className="quantity-box">
                          <button
                            type="button"
                            disabled={placing}
                            onClick={() =>
                              updateQuantity(
                                item.food._id,
                                Number(item.quantity) - 1
                              )
                            }
                          >
                            −
                          </button>

                          <span>{item.quantity}</span>

                          <button
                            type="button"
                            disabled={placing}
                            onClick={() =>
                              updateQuantity(
                                item.food._id,
                                Number(item.quantity) + 1
                              )
                            }
                          >
                            +
                          </button>
                        </div>

                        <button
                          type="button"
                          className="remove-btn"
                          disabled={placing}
                          onClick={() =>
                            updateQuantity(item.food._id, 0)
                          }
                        >
                          Remove
                        </button>
                      </div>
                    </div>

                    <div className="item-total">
                      ₹
                      {Number(item.food?.price || 0) *
                        Number(item.quantity || 0)}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="section-card">
              <div className="section-heading">
                <div>
                  <h2>Delivery Address</h2>
                  <p>
                    Where should we deliver your food?
                  </p>
                </div>

                <span className="address-icon">📍</span>
              </div>

              <div className="form-grid">
                <div className="input-group">
                  <label>Address Label</label>
                  <input
                    value={address.label}
                    onChange={(e) =>
                      updateAddress("label", e.target.value)
                    }
                    placeholder="Home"
                  />
                </div>

                <div className="input-group">
                  <label>Street Address</label>
                  <input
                    value={address.street}
                    onChange={(e) =>
                      updateAddress("street", e.target.value)
                    }
                    placeholder="Enter your street"
                  />
                </div>

                <div className="input-group">
                  <label>City</label>
                  <input
                    value={address.city}
                    onChange={(e) =>
                      updateAddress("city", e.target.value)
                    }
                    placeholder="Enter city"
                  />
                </div>

                <div className="input-group">
                  <label>State</label>
                  <input
                    value={address.state}
                    onChange={(e) =>
                      updateAddress("state", e.target.value)
                    }
                    placeholder="Enter state"
                  />
                </div>

                <div className="input-group">
                  <label>Pincode</label>
                  <input
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    value={address.pincode}
                    onChange={(e) =>
                      updateAddress(
                        "pincode",
                        e.target.value.replace(/\D/g, "")
                      )
                    }
                    placeholder="6-digit pincode"
                  />
                </div>

                <div className="input-group">
                  <label>Phone Number</label>
                  <input
                    type="text"
                    inputMode="numeric"
                    maxLength={10}
                    value={address.phone}
                    onChange={(e) =>
                      updateAddress(
                        "phone",
                        e.target.value.replace(/\D/g, "")
                      )
                    }
                    placeholder="10-digit phone number"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="cart-right">
            <div className="summary-card">
              <div className="summary-title">
                <div>
                  <h2>Order Summary</h2>
                  <p>Review your order</p>
                </div>
                <span className="summary-icon">🧾</span>
              </div>

              <div className="summary-row">
                <span>Subtotal</span>
                <strong>₹{subtotal}</strong>
              </div>

              <div className="summary-row">
                <span>Delivery Fee</span>
                <strong className={deliveryCharge === 0 ? "free-text" : ""}>
                  {deliveryCharge === 0
                    ? "FREE"
                    : `₹${deliveryCharge}`}
                </strong>
              </div>

              {deliveryCharge > 0 && (
                <div className="free-delivery-note">
                  Add ₹{500 - subtotal} more for FREE delivery.
                </div>
              )}

              <div className="summary-divider"></div>

              <div className="total-row">
                <div>
                  <span>Total</span>
                  <small>Including delivery charges</small>
                </div>

                <strong>₹{grandTotal}</strong>
              </div>

              <div className="payment-title">
                Choose Payment Method
              </div>

              <button
                type="button"
                className="payment-btn cod-btn"
                disabled={placing}
                onClick={() => checkout("cod")}
              >
                <span className="payment-icon">💵</span>
                <span className="payment-content">
                  <b>Cash on Delivery</b>
                  <small>Pay when your order arrives</small>
                </span>
                <span className="payment-arrow">→</span>
              </button>

              <button
                type="button"
                className="payment-btn online-btn"
                disabled={placing}
                onClick={() => checkout("online")}
              >
                <span className="payment-icon">💳</span>
                <span className="payment-content">
                  <b>Pay Online</b>
                  <small>Online payment option</small>
                </span>
                <span className="payment-arrow">→</span>
              </button>

              {placing && (
                <div className="placing-order">
                  Processing your order...
                </div>
              )}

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
