const mongoose = require("mongoose");

const foodPartnerSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    contactName: {
      type: String,
      required: true,
      trim: true,
    },

    phone: {
      type: String,
      required: true,
      trim: true,
    },

    address: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: true,
    },

    profileImage: {
      type: String,
      default: "/photos/crave-corner.jpg",
    },

    isActive: {
      type: Boolean,
      default: true,
    },

    totalMeals: {
      type: Number,
      default: 0,
    },

    customersServed: {
      type: Number,
      default: 0,
    },

    foodItems: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Food",
      },
    ],
  },
  {
    timestamps: true,
  }
);

const foodPartnerModel = mongoose.model(
  "foodpartner",
  foodPartnerSchema
);

module.exports = foodPartnerModel;