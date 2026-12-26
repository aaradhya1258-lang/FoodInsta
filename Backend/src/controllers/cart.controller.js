const mongoose = require("mongoose");
const cartModel = require("../models/cart.model");
const foodModel = require("../models/food.model");

const getCart = async (req, res) => {
  try {
    const userId = req.user._id;

    let cart = await cartModel
      .findOne({ user: userId })
      .populate({
        path: "items.food",
        populate: {
          path: "foodPartner",
          select: "name address profileImage",
        },
      });

    if (!cart) {
      cart = await cartModel.create({
        user: userId,
        items: [],
      });
    }

    return res.status(200).json({
      message: "Cart fetched successfully",
      cart,
    });
  } catch (error) {
    console.error("Get Cart Error:", error);

    return res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

const addToCart = async (req, res) => {
  try {
    const userId = req.user._id;
    const { food, quantity = 1 } = req.body;

    if (!food) {
      return res.status(400).json({
        message: "Food ID is required",
      });
    }

    if (!mongoose.Types.ObjectId.isValid(food)) {
      return res.status(400).json({
        message: "Invalid food ID",
      });
    }

    const foodItem = await foodModel.findById(food);

    if (!foodItem) {
      return res.status(404).json({
        message: "Food not found",
      });
    }

    const qty = Number(quantity);

    if (!Number.isInteger(qty) || qty < 1) {
      return res.status(400).json({
        message: "Quantity must be at least 1",
      });
    }

    let cart = await cartModel.findOne({ user: userId });

    if (!cart) {
      cart = new cartModel({
        user: userId,
        items: [
          {
            food: foodItem._id,
            quantity: qty,
          },
        ],
      });

      await cart.save();
    } else {
      const existingItem = cart.items.find(
        (item) => item.food.toString() === foodItem._id.toString()
      );

      if (existingItem) {
        existingItem.quantity += qty;
      } else {
        cart.items.push({
          food: foodItem._id,
          quantity: qty,
        });
      }

      await cart.save();
    }

    cart = await cartModel
      .findById(cart._id)
      .populate({
        path: "items.food",
        populate: {
          path: "foodPartner",
          select: "name address profileImage",
        },
      });

    return res.status(200).json({
      message: "Food added to cart successfully",
      cart,
    });
  } catch (error) {
    console.error("Add To Cart Error:", error);

    return res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

const updateCartItem = async (req, res) => {
  try {
    const userId = req.user._id;
    const { foodId } = req.params;
    const { quantity } = req.body;

    if (!mongoose.Types.ObjectId.isValid(foodId)) {
      return res.status(400).json({
        message: "Invalid food ID",
      });
    }

    const qty = Number(quantity);

    if (!Number.isInteger(qty) || qty < 1) {
      return res.status(400).json({
        message: "Quantity must be at least 1",
      });
    }

    const cart = await cartModel.findOne({ user: userId });

    if (!cart) {
      return res.status(404).json({
        message: "Cart not found",
      });
    }

    const item = cart.items.find(
      (item) => item.food.toString() === foodId
    );

    if (!item) {
      return res.status(404).json({
        message: "Food not found in cart",
      });
    }

    item.quantity = qty;

    await cart.save();

    const updatedCart = await cartModel
      .findById(cart._id)
      .populate({
        path: "items.food",
        populate: {
          path: "foodPartner",
          select: "name address profileImage",
        },
      });

    return res.status(200).json({
      message: "Cart updated successfully",
      cart: updatedCart,
    });
  } catch (error) {
    console.error("Update Cart Error:", error);

    return res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

const removeCartItem = async (req, res) => {
  try {
    const userId = req.user._id;
    const { foodId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(foodId)) {
      return res.status(400).json({
        message: "Invalid food ID",
      });
    }

    const cart = await cartModel.findOne({ user: userId });

    if (!cart) {
      return res.status(404).json({
        message: "Cart not found",
      });
    }

    cart.items = cart.items.filter(
      (item) => item.food.toString() !== foodId
    );

    await cart.save();

    const updatedCart = await cartModel
      .findById(cart._id)
      .populate({
        path: "items.food",
        populate: {
          path: "foodPartner",
          select: "name address profileImage",
        },
      });

    return res.status(200).json({
      message: "Food removed from cart",
      cart: updatedCart,
    });
  } catch (error) {
    console.error("Remove Cart Item Error:", error);

    return res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

const clearCart = async (req, res) => {
  try {
    const userId = req.user._id;

    const cart = await cartModel.findOne({ user: userId });

    if (!cart) {
      return res.status(404).json({
        message: "Cart not found",
      });
    }

    cart.items = [];

    await cart.save();

    return res.status(200).json({
      message: "Cart cleared successfully",
      cart,
    });
  } catch (error) {
    console.error("Clear Cart Error:", error);

    return res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

module.exports = {
  getCart,
  addToCart,
  updateCartItem,
  removeCartItem,
  clearCart,
};