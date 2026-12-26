const express = require("express");

const {
    createOrder,
    getUserOrders,
    getFoodPartnerOrders,
    updateOrderStatus,
    cancelOrder
} = require("../controllers/order.controller");

const {
    authUserMiddleware,
    authFoodPartnerMiddleware
} = require("../middlewares/auth.middleware");

const router = express.Router();

// ==========================
// USER ROUTES
// ==========================

router.post(
    "/",
    authUserMiddleware,
    createOrder
);

router.get(
    "/",
    authUserMiddleware,
    getUserOrders
);

router.put(
    "/:id/cancel",
    authUserMiddleware,
    cancelOrder
);

// ==========================
// FOOD PARTNER ROUTES
// ==========================

router.get(
    "/partner",
    authFoodPartnerMiddleware,
    getFoodPartnerOrders
);

router.put(
    "/:id/status",
    authFoodPartnerMiddleware,
    updateOrderStatus
);

module.exports = router;