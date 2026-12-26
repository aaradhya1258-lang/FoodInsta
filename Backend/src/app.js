require("dotenv").config();

const express = require("express");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");

const app = express();

const allowed = (process.env.FRONTEND_URL || "http://localhost:5173")
    .split(",")
    .map((x) => x.trim());

app.use(helmet());

app.use(
    cors({
        origin: (origin, callback) => {
            if (!origin || allowed.includes(origin)) {
                return callback(null, true);
            }

            callback(new Error("CORS blocked"));
        },
        credentials: true,
    })
);

app.use(express.json({ limit: "2mb" }));

app.use(cookieParser());

app.use(
    rateLimit({
        windowMs: 15 * 60 * 1000,
        max: 1000,
        standardHeaders: true,
        legacyHeaders: false,
    })
);

// ===============================
// Health Routes
// ===============================

app.get("/", (req, res) => {
    res.json({
        name: "Foodie API",
        version: "2.0.0",
        status: "ok",
    });
});

app.get("/api/health", (req, res) => {
    res.json({
        status: "ok",
    });
});

// ===============================
// Routes
// ===============================

app.use(
    "/api/auth",
    require("./routes/auth.routes")
);

app.use(
    "/api/food",
    require("./routes/food.routes")
);

app.use(
    "/api/save",
    require("./routes/save.routes")
);

app.use(
    "/api/orders",
    require("./routes/order.routes")
);

app.use(
    "/api/cart",
    require("./routes/cart.routes")
);

app.use(
    "/api/reviews",
    require("./routes/review.routes")
);

app.use(
    "/api/payments",
    require("./routes/payment.routes")
);

app.use(
    "/api/notifications",
    require("./routes/notification.routes")
);

app.use(
    "/api/food-partner",
    require("./routes/food-partner.routes")
);

app.use(
    "/api/admin",
    require("./routes/admin.routes")
);

// ===============================
// Error Handler
// ===============================

app.use((err, req, res, next) => {
    console.error(err);

    res.status(500).json({
        message: err.message || "Internal server error",
    });
});

module.exports = app;