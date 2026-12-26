const express = require("express");

const {
    pay,
    getUserPayments,
} = require("../controllers/payment.controller");

const {
    authUserMiddleware,
} = require("../middlewares/auth.middleware");

const router = express.Router();

// ==========================
// PROCESS PAYMENT
// ==========================

router.post(
    "/pay",
    authUserMiddleware,
    pay
);

// ==========================
// GET USER PAYMENTS
// ==========================

router.get(
    "/",
    authUserMiddleware,
    getUserPayments
);

module.exports = router;