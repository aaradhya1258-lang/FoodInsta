const mongoose = require("mongoose");

const commentSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
      required: true,
    },

    text: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { timestamps: true }
);

const foodSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },

  // NEW: Food price
  price: {
    type: Number,
    required: true,
    min: 0,
  },

  video: {
    type: String,
    required: true,
  },

  description: {
    type: String,
    required: true,
  },

  foodPartner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "foodpartner",
    required: true,
  },

  comments: [commentSchema],

  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const foodModel = mongoose.model("food", foodSchema);

module.exports = foodModel;