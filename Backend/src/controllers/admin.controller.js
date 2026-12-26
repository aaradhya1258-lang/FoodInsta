const bcrypt = require("bcryptjs");

const userModel = require("../models/user.model");
const foodPartnerModel = require("../models/foodpartner.model");
const orderModel = require("../models/order.model");


// ======================================================
// SETUP ADMIN
// ======================================================

async function setupAdmin(req, res) {
  try {
    const email = (process.env.ADMIN_EMAIL || "")
      .toLowerCase()
      .trim();

    const password = process.env.ADMIN_PASSWORD || "";

    if (!email || !password) {
      return res.status(400).json({
        message:
          "Set ADMIN_EMAIL and ADMIN_PASSWORD in .env",
      });
    }

    const hash = await bcrypt.hash(password, 12);

    const admin = await userModel.findOneAndUpdate(
      { email },
      {
        fullName: "Platform Admin",
        email,
        password: hash,
        role: "admin",
      },
      {
        upsert: true,
        new: true,
        setDefaultsOnInsert: true,
      }
    );

    return res.status(200).json({
      message: "Admin account ready",
      admin: {
        id: admin._id,
        fullName: admin.fullName,
        email: admin.email,
        role: admin.role,
      },
    });
  } catch (error) {
    console.error("Setup Admin Error:", error);

    return res.status(500).json({
      message: "Failed to setup admin",
      error: error.message,
    });
  }
}


// ======================================================
// DASHBOARD
// ======================================================

async function getDashboard(req, res) {
  try {
    const [
      totalUsers,
      totalPartners,
      totalOrders,
      completedOrders,
      revenueResult,
    ] = await Promise.all([
      userModel.countDocuments({
        role: { $ne: "admin" },
      }),

      foodPartnerModel.countDocuments(),

      orderModel.countDocuments(),

      orderModel.countDocuments({
        status: "completed",
      }),

      orderModel.aggregate([
        {
          $match: {
            status: "completed",
          },
        },
        {
          $group: {
            _id: null,
            revenue: {
              $sum: "$totalAmount",
            },
          },
        },
      ]),
    ]);

    const revenue =
      revenueResult.length > 0
        ? revenueResult[0].revenue
        : 0;

    return res.status(200).json({
      stats: {
        users: totalUsers,
        partners: totalPartners,
        orders: totalOrders,
        completedOrders,
        revenue,
      },
    });
  } catch (error) {
    console.error(
      "Admin Dashboard Error:",
      error
    );

    return res.status(500).json({
      message: "Failed to load dashboard",
      error: error.message,
    });
  }
}


// ======================================================
// USERS
// ======================================================

async function listUsers(req, res) {
  try {
    const users = await userModel
      .find({
        role: { $ne: "admin" },
      })
      .select("-password")
      .sort({
        createdAt: -1,
      });

    return res.status(200).json({
      users,
    });
  } catch (error) {
    console.error(
      "List Users Error:",
      error
    );

    return res.status(500).json({
      message: "Failed to fetch users",
      error: error.message,
    });
  }
}


// ======================================================
// DELETE USER
// ======================================================

async function deleteUser(req, res) {
  try {
    const user = await userModel.findById(
      req.params.id
    );

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    if (user.role === "admin") {
      return res.status(400).json({
        message: "Admin account cannot be deleted",
      });
    }

    await userModel.findByIdAndDelete(
      req.params.id
    );

    return res.status(200).json({
      message: "User deleted successfully",
    });
  } catch (error) {
    console.error(
      "Delete User Error:",
      error
    );

    return res.status(500).json({
      message: "Failed to delete user",
      error: error.message,
    });
  }
}


// ======================================================
// FOOD PARTNERS
// ======================================================

async function getPartners(req, res) {
  try {
    const partners = await foodPartnerModel
      .find({})
      .select("-password")
      .sort({
        createdAt: -1,
      });

    return res.status(200).json({
      partners,
    });
  } catch (error) {
    console.error(
      "Get Partners Error:",
      error
    );

    return res.status(500).json({
      message: "Failed to fetch partners",
      error: error.message,
    });
  }
}


// ======================================================
// TOGGLE PARTNER
// ======================================================

async function togglePartner(req, res) {
  try {
    const partner =
      await foodPartnerModel.findById(
        req.params.id
      );

    if (!partner) {
      return res.status(404).json({
        message: "Food partner not found",
      });
    }

    partner.isActive = !partner.isActive;

    await partner.save();

    return res.status(200).json({
      message: partner.isActive
        ? "Food partner enabled"
        : "Food partner disabled",

      partner,
    });
  } catch (error) {
    console.error(
      "Toggle Partner Error:",
      error
    );

    return res.status(500).json({
      message: "Failed to update partner",
      error: error.message,
    });
  }
}


// ======================================================
// ORDERS
// ======================================================

async function getOrders(req, res) {
  try {
    const orders = await orderModel
      .find({})
      .populate(
        "user",
        "fullName email"
      )
      .populate(
        "foodPartner",
        "name email"
      )
      .populate(
        "foodItems.food",
        "name price"
      )
      .sort({
        createdAt: -1,
      });

    return res.status(200).json({
      orders,
    });
  } catch (error) {
    console.error(
      "Get Orders Error:",
      error
    );

    return res.status(500).json({
      message: "Failed to fetch orders",
      error: error.message,
    });
  }
}


module.exports = {
  setupAdmin,
  getDashboard,
  listUsers,
  deleteUser,
  getPartners,
  togglePartner,
  getOrders,
};