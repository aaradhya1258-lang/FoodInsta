const mongoose = require("mongoose");

const notificationSchema = new mongoose.Schema(
    {
        recipientType: {
            type: String,
            enum: ["user", "foodPartner"],
            required: true
        },

        recipient: {
            type: mongoose.Schema.Types.ObjectId,
            required: true
        },

        title: {
            type: String,
            required: true
        },

        message: {
            type: String,
            required: true
        },

        read: {
            type: Boolean,
            default: false
        }
    },
    {
        timestamps: true
    }
);

const notificationModel = mongoose.model("notification", notificationSchema);
module.exports = notificationModel;