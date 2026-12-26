const notificationModel = require("../models/notification.model");

async function list(req, res) {
    try {
        const notifications = await notificationModel
            .find({
                recipientType: "user",
                recipient: req.user._id
            })
            .sort({
                createdAt: -1
            })
            .limit(50);

        return res.status(200).json({
            notifications
        });

    } catch (error) {
        console.error("List Notification Error:", error);

        return res.status(500).json({
            message: "Failed to fetch notifications",
            error: error.message
        });
    }
}

async function create(req, res) {
    try {
        const {
            recipientType,
            recipient,
            title,
            message
        } = req.body;

        if (
            !recipientType ||
            !recipient ||
            !title ||
            !message
        ) {
            return res.status(400).json({
                message:
                    "recipientType, recipient, title and message are required"
            });
        }

        if (
            !["user", "foodPartner"].includes(
                recipientType
            )
        ) {
            return res.status(400).json({
                message:
                    "recipientType must be user or foodPartner"
            });
        }

        const notification =
            await notificationModel.create({
                recipientType,
                recipient,
                title,
                message,
                read: false
            });

        return res.status(201).json({
            message: "Notification created successfully",
            notification
        });

    } catch (error) {
        console.error(
            "Create Notification Error:",
            error
        );

        return res.status(500).json({
            message: "Failed to create notification",
            error: error.message
        });
    }
}

async function read(req, res) {
    try {
        const notification =
            await notificationModel.findOneAndUpdate(
                {
                    _id: req.params.id,
                    recipientType: "user",
                    recipient: req.user._id
                },
                {
                    $set: {
                        read: true
                    }
                },
                {
                    new: true
                }
            );

        if (!notification) {
            return res.status(404).json({
                message: "Notification not found"
            });
        }

        return res.status(200).json({
            message: "Notification marked as read",
            notification
        });

    } catch (error) {
        console.error(
            "Read Notification Error:",
            error
        );

        return res.status(500).json({
            message: "Failed to mark notification as read",
            error: error.message
        });
    }
}

module.exports = {
    list,
    create,
    read
};