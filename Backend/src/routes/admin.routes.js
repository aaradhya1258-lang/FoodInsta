const express = require("express");

const {
  authUserMiddleware,
} = require("../middlewares/auth.middleware");

const {
  authAdminMiddleware,
} = require("../middlewares/admin.middleware");

const {
  setupAdmin,
  getDashboard,
  listUsers,
  deleteUser,
  getPartners,
  togglePartner,
  getOrders,
} = require("../controllers/admin.controller");

const router = express.Router();


// ======================================================
// ADMIN SETUP
// ======================================================

router.post(
  "/setup",
  setupAdmin
);


// ======================================================
// ADMIN PROTECTED ROUTES
// ======================================================

router.use(
  authUserMiddleware,
  authAdminMiddleware
);


// Dashboard

router.get(
  "/dashboard",
  getDashboard
);


// Users

router.get(
  "/users",
  listUsers
);

router.delete(
  "/users/:id",
  deleteUser
);


// Food Partners

router.get(
  "/partners",
  getPartners
);

router.patch(
  "/partners/:id/toggle",
  togglePartner
);


// Orders

router.get(
  "/orders",
  getOrders
);


module.exports = router;