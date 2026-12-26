const mongoose = require("mongoose");

const saveSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
      required: true,
    },

    food: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "food",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

// Prevent the same user from saving the same video twice
saveSchema.index(
  {
    user: 1,
    food: 1,
  },
  {
    unique: true,
  }
);

const saveModel = mongoose.model("save", saveSchema);

module.exports = saveModel;