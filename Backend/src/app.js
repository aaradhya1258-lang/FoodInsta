
require("dotenv").config();

const express = require("express");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");

const app = express();

// ======================================================
// CORS CONFIGURATION
// ======================================================

const allowedOrigins = (
  process.env.FRONTEND_URL || "http://localhost:5173"
)
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      console.error("Blocked CORS origin:", origin);

      return callback(null, false);
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// ======================================================
// SECURITY MIDDLEWARE
// ======================================================

app.use(
  helmet({
    crossOriginResourcePolicy: {
      policy: "cross-origin",
    },
  })
);

// ======================================================
// BODY PARSER
// ======================================================

app.use(express.json({ limit: "2mb" }));

app.use(express.urlencoded({
  extended: true,
  limit: "2mb",
}));

// ======================================================
// COOKIE PARSER
// ======================================================

app.use(cookieParser());

// ======================================================
// RATE LIMIT
// ======================================================

app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 1000,
    standardHeaders: true,
    legacyHeaders: false,
  })
);

// ======================================================
// HEALTH ROUTES
// ======================================================

app.get("/", (req, res) => {
  res.status(200).json({
    name: "Foodie API",
    version: "2.0.0",
    status: "ok",
  });
});

app.get("/api/health", (req, res) => {
  res.status(200).json({
    status: "ok",
  });
});

// ======================================================
// API ROUTES
// ======================================================

app.use("/api/auth", require("./routes/auth.routes"));

app.use("/api/food", require("./routes/food.routes"));

app.use("/api/save", require("./routes/save.routes"));

app.use("/api/orders", require("./routes/order.routes"));

app.use("/api/cart", require("./routes/cart.routes"));

app.use("/api/reviews", require("./routes/review.routes"));

app.use("/api/payments", require("./routes/payment.routes"));

app.use("/api/notifications", require("./routes/notification.routes"));

app.use("/api/food-partner", require("./routes/food-partner.routes"));

app.use("/api/admin", require("./routes/admin.routes"));

// ======================================================
// 404 HANDLER
// ======================================================

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API route not found",
    path: req.originalUrl,
  });
});

// ======================================================
// GLOBAL ERROR HANDLER
// ======================================================

app.use((err, req, res, next) => {
  console.error("GLOBAL ERROR:", err);

  if (res.headersSent) {
    return next(err);
  }

  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal server error",
  });
});

// ======================================================
// EXPORT
// ======================================================

module.exports = app;
