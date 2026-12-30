import React, { useEffect, useState } from "react";
import axios from "axios";
import "../../styles/payments.css";

const API = "https://foodinsta-backend.onrender.com";

const Payments = () => {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPayments();
  }, []);

  const fetchPayments = async () => {
    try {
      setLoading(true);

      const response = await axios.get(
        `${API}/api/payments`,
        {
          withCredentials: true,
        }
      );

      const data = response.data;

      if (Array.isArray(data)) {
        setPayments(data);
      } else if (Array.isArray(data.payments)) {
        setPayments(data.payments);
      } else if (Array.isArray(data.data)) {
        setPayments(data.data);
      } else {
        setPayments([]);
      }
    } catch (error) {
      console.error(
        "Payment fetch error:",
        error.response?.data || error.message
      );

      setPayments([]);
    } finally {
      setLoading(false);
    }
  };

  const getStatusClass = (status) => {
    const value = String(status || "").toLowerCase();

    if (value === "paid" || value === "success" || value === "successful") {
      return "payment-status success";
    }

    if (value === "pending") {
      return "payment-status pending";
    }

    if (value === "failed") {
      return "payment-status failed";
    }

    if (value === "refunded") {
      return "payment-status refunded";
    }

    return "payment-status";
  };

  const getStatusText = (status) => {
    const value = String(status || "").toLowerCase();

    if (value === "paid" || value === "success" || value === "successful") {
      return "✓ Paid";
    }

    if (value === "pending") {
      return "◷ Pending";
    }

    if (value === "failed") {
      return "✕ Failed";
    }

    if (value === "refunded") {
      return "↩ Refunded";
    }

    return status || "Unknown";
  };

  const getPaymentMethod = (payment) => {
    return (
      payment.paymentMethod ||
      payment.method ||
      payment.order?.paymentMethod ||
      "Online"
    );
  };

  const getAmount = (payment) => {
    return (
      payment.amount ??
      payment.totalAmount ??
      payment.order?.totalAmount ??
      0
    );
  };

  const getTransactionId = (payment) => {
    return (
      payment.transactionId ||
      payment.transactionID ||
      payment.txnId ||
      "Not available"
    );
  };

  const getOrderId = (payment) => {
    const order =
      payment.order?._id ||
      payment.order?.id ||
      payment.order;

    if (!order) {
      return "N/A";
    }

    return String(order).slice(-8).toUpperCase();
  };

  const getDate = (payment) => {
    const date =
      payment.createdAt ||
      payment.date ||
      payment.paidAt;

    if (!date) {
      return "N/A";
    }

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  if (loading) {
    return (
      <div className="payments-page">
        <div className="payments-loading">
          <div className="payments-spinner"></div>

          <h2>Loading Payments</h2>

          <p>Please wait...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="payments-page">
      <div className="payments-container">

        <div className="payments-header">
          <div>
            <p className="payments-small-title">
              FOODIE
            </p>

            <h1>Payments</h1>

            <p className="payments-subtitle">
              View your payment history and transaction details.
            </p>
          </div>

          <div className="payment-count-card">
            <strong>{payments.length}</strong>

            <span>
              Transactions
            </span>
          </div>
        </div>

        <section className="payments-card">

          <div className="payments-section-header">
            <div>
              <h2>Payment History</h2>

              <p>
                Your recent Foodie transactions.
              </p>
            </div>
          </div>

          {payments.length === 0 ? (
            <div className="payments-empty">

              <div className="payments-empty-icon">
                💳
              </div>

              <h2>No Payments Yet</h2>

              <p>
                Your payment transactions will appear
                here after you place an order.
              </p>

            </div>
          ) : (
            <div className="payment-list">

              {payments.map((payment, index) => (
                <div
                  className="payment-item"
                  key={payment._id || index}
                >

                  <div className="payment-main">

                    <div className="payment-icon">
                      💳
                    </div>

                    <div className="payment-info">

                      <h3>
                        Payment #{index + 1}
                      </h3>

                      <p>
                        Order #
                        {getOrderId(payment)}
                      </p>

                    </div>

                  </div>

                  <div className="payment-details">

                    <div className="payment-detail">

                      <span>
                        Amount
                      </span>

                      <strong>
                        ₹{Number(getAmount(payment)).toFixed(0)}
                      </strong>

                    </div>

                    <div className="payment-detail">

                      <span>
                        Method
                      </span>

                      <strong className="method-text">
                        {getPaymentMethod(payment)}
                      </strong>

                    </div>

                    <div className="payment-detail">

                      <span>
                        Transaction ID
                      </span>

                      <strong className="transaction-id">
                        {getTransactionId(payment)}
                      </strong>

                    </div>

                    <div className="payment-detail">

                      <span>
                        Date
                      </span>

                      <strong>
                        {getDate(payment)}
                      </strong>

                    </div>

                  </div>

                  <div>
                    <span
                      className={getStatusClass(
                        payment.paymentStatus ||
                        payment.status
                      )}
                    >
                      {getStatusText(
                        payment.paymentStatus ||
                        payment.status
                      )}
                    </span>
                  </div>

                </div>
              ))}

            </div>
          )}

        </section>

      </div>
    </div>
  );
};

export default Payments;