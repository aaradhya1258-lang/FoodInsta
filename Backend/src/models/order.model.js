const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "user",
            required: true,
        },

        foodPartner: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "foodpartner",
            required: true,
        },

        foodItems: [
            {
                food: {
                    type: mongoose.Schema.Types.ObjectId,
                    ref: "food",
                    required: true,
                },

                quantity: {
                    type: Number,
                    required: true,
                    min: 1,
                },

                price: {
                    type: Number,
                    required: true,
                    min: 0,
                },
            },
        ],

        totalMeals: {
            type: Number,
            required: true,
            min: 1,
        },

        totalAmount: {
            type: Number,
            required: true,
            min: 0,
            default: 0,
        },

        paymentMethod: {
            type: String,
            enum: ["cod", "online"],
            required: true,
        },

        paymentStatus: {
            type: String,
            enum: ["pending", "paid", "failed", "refunded"],
            default: "pending",
        },

        status: {
            type: String,
            enum: [
                "pending",
                "confirmed",
                "preparing",
                "ready",
                "completed",
                "cancelled",
            ],
            default: "pending",
        },
    },
    {
        timestamps: true,
    }
);

const orderModel = mongoose.model("order", orderSchema);

module.exports = orderModel;