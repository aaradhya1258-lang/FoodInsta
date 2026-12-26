const notificationModel = require("../models/notification.model");

async function createNotification({
    recipientType,
    recipient,
    title,
    message
}) {
    try {
        if (!recipientType) {
            console.error("Notification recipientType is missing");
            return null;
        }

        if (!recipient) {
            console.error("Notification recipient is missing");
            return null;
        }

        if (!title) {
            console.error("Notification title is missing");
            return null;
        }

        if (!message) {
            console.error("Notification message is missing");
            return null;
        }

        if (!["user", "foodPartner"].includes(recipientType)) {
            console.error(
                "Invalid notification recipientType:",
                recipientType
            );
            return null;
        }

        const notification =
            await notificationModel.create({
                recipientType,
                recipient,
                title,
                message,
                read: false
            });

        return notification;

    } catch (error) {
        console.error(
            "Create Notification Service Error:",
            error
        );

        return null;
    }
}

module.exports = {
    createNotification
};