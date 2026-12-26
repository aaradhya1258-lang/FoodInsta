const express = require("express");
const {
  getCart,
  addToCart,
  updateCartItem,
  removeCartItem,
  clearCart,
} = require("../controllers/cart.controller");
const { authUserMiddleware } = require("../middlewares/auth.middleware");

const router = express.Router();

// Get current user's cart
router.get("/", authUserMiddleware, getCart);

// Add food to cart
router.post("/add", authUserMiddleware, addToCart);

// Update quantity of a cart item
router.put("/update/:foodId", authUserMiddleware, updateCartItem);

// Remove a specific cart item
router.delete("/remove/:foodId", authUserMiddleware, removeCartItem);

// Clear entire cart
router.delete("/clear", authUserMiddleware, clearCart);

module.exports = router;
