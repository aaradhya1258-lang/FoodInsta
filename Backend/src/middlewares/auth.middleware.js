
const foodPartnerModel = require("../models/foodpartner.model");
const userModel = require("../models/user.model");
const jwt = require("jsonwebtoken");

// ======================================================
// AUTH FOOD PARTNER
// ======================================================

async function authFoodPartnerMiddleware(req, res, next) {
  try {
    const token = req.cookies?.foodPartnerToken;

    console.log("========== FOOD PARTNER AUTH ==========");
    console.log("Food Partner Token:", token ? "Present" : "Missing");

    if (!token) {
      return res.status(401).json({
        message: "Please login as food partner first",
      });
    }

    if (!process.env.JWT_SECRET) {
      console.error("JWT_SECRET is missing");
      return res.status(500).json({
        message: "Server authentication configuration error",
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (!decoded.id) {
      return res.status(401).json({
        message: "Invalid food partner token",
      });
    }

    const foodPartner = await foodPartnerModel.findById(decoded.id);

    if (!foodPartner) {
      return res.status(401).json({
        message: "Food partner not found",
      });
    }

    req.foodPartner = foodPartner;

    next();
  } catch (err) {
    console.error("Food partner authentication error:", err.message);

    return res.status(401).json({
      message: "Invalid or expired food partner token",
    });
  }
}

// ======================================================
// AUTH USER
// ======================================================

async function authUserMiddleware(req, res, next) {
  try {
    const token = req.cookies?.userToken;

    console.log("========== USER AUTH ==========");
    console.log("User Token:", token ? "Present" : "Missing");

    if (!token) {
      return res.status(401).json({
        message: "Please login as user first",
      });
    }

    if (!process.env.JWT_SECRET) {
      console.error("JWT_SECRET is missing");
      return res.status(500).json({
        message: "Server authentication configuration error",
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (!decoded.id) {
      return res.status(401).json({
        message: "Invalid user token",
      });
    }

    const user = await userModel.findById(decoded.id);

    if (!user) {
      return res.status(401).json({
        message: "User not found",
      });
    }

    req.user = user;

    next();
  } catch (err) {
    console.error("User authentication error:", err.message);

    return res.status(401).json({
      message: "Invalid or expired user token",
    });
  }
}

// ======================================================
// EXPORTS
// ======================================================

module.exports = {
  authFoodPartnerMiddleware,
  authUserMiddleware,
};
