const mongoose = require("mongoose");

const orderModel = require("../models/order.model");
const foodModel = require("../models/food.model");
const foodPartnerModel = require("../models/foodpartner.model");

const {
    createNotification
} = require("../services/notification.service");

// ======================================================
// CREATE ORDER
// ======================================================

async function createOrder(req, res) {
    try {
        const userId = req.user._id;

        const {
            foodPartner,
            foodItems,
            paymentMethod
        } = req.body;

        if (!foodPartner) {
            return res.status(400).json({
                message: "Food partner is required"
            });
        }

        if (!mongoose.Types.ObjectId.isValid(foodPartner)) {
            return res.status(400).json({
                message: "Invalid food partner ID"
            });
        }

        if (
            !Array.isArray(foodItems) ||
            foodItems.length === 0
        ) {
            return res.status(400).json({
                message: "At least one food item is required"
            });
        }

        if (!["cod", "online"].includes(paymentMethod)) {
            return res.status(400).json({
                message: "Invalid payment method. Use cod or online"
            });
        }

        const partner =
            await foodPartnerModel.findById(foodPartner);

        if (!partner) {
            return res.status(404).json({
                message: "Food partner not found"
            });
        }

        const validatedFoodItems = [];

        let totalMeals = 0;
        let totalAmount = 0;

        for (const item of foodItems) {
            if (
                !item.food ||
                item.quantity === undefined
            ) {
                return res.status(400).json({
                    message: "Food ID and quantity are required"
                });
            }

            if (
                !mongoose.Types.ObjectId.isValid(item.food)
            ) {
                return res.status(400).json({
                    message: "Invalid food ID"
                });
            }

            const food =
                await foodModel.findById(item.food);

            if (!food) {
                return res.status(404).json({
                    message: "Food item not found"
                });
            }

            if (
                !food.foodPartner ||
                food.foodPartner.toString() !==
                foodPartner.toString()
            ) {
                return res.status(400).json({
                    message:
                        "Food item does not belong to this food partner"
                });
            }

            const quantity =
                Number(item.quantity);

            if (
                !Number.isInteger(quantity) ||
                quantity < 1
            ) {
                return res.status(400).json({
                    message:
                        "Quantity must be a positive integer"
                });
            }

            const price =
                Number(food.price);

            if (
                !Number.isFinite(price) ||
                price < 0
            ) {
                return res.status(400).json({
                    message:
                        "Invalid price for food item"
                });
            }

            totalMeals += quantity;
            totalAmount += price * quantity;

            validatedFoodItems.push({
                food: food._id,
                quantity: quantity,
                price: price
            });
        }

        const order =
            await orderModel.create({
                user: userId,

                foodPartner: foodPartner,

                foodItems:
                    validatedFoodItems,

                totalMeals:
                    totalMeals,

                totalAmount:
                    totalAmount,

                paymentMethod:
                    paymentMethod,

                paymentStatus:
                    "pending",

                status:
                    "pending"
            });

        await createNotification({
            recipientType: "user",
            recipient: userId,
            title: "Order Placed",
            message:
                "Your order has been placed successfully."
        });

        await createNotification({
            recipientType: "foodPartner",
            recipient: foodPartner,
            title: "New Order Received",
            message:
                "You have received a new food order."
        });

        return res.status(201).json({
            message:
                "Order created successfully",

            order: order
        });

    } catch (error) {
        console.error(
            "Create Order Error:",
            error
        );

        console.error(
            "Create Order Stack:",
            error.stack
        );

        return res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
}

// ======================================================
// GET USER ORDERS
// ======================================================

async function getUserOrders(req, res) {
    try {
        const userId = req.user._id;

        const orders =
            await orderModel
                .find({
                    user: userId
                })
                .populate(
                    "foodPartner",
                    "name profileImage address"
                )
                .populate(
                    "foodItems.food",
                    "name video description price"
                )
                .sort({
                    createdAt: -1
                });

        return res.status(200).json({
            message:
                "Orders fetched successfully",

            orders: orders
        });

    } catch (error) {
        console.error(
            "Get User Orders Error:",
            error
        );

        return res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
}

// ======================================================
// GET FOOD PARTNER ORDERS
// ======================================================

async function getFoodPartnerOrders(req, res) {
    try {
        const foodPartnerId =
            req.foodPartner._id;

        const orders =
            await orderModel
                .find({
                    foodPartner:
                        foodPartnerId
                })
                .populate(
                    "user",
                    "fullName email"
                )
                .populate(
                    "foodItems.food",
                    "name video description price"
                )
                .sort({
                    createdAt: -1
                });

        return res.status(200).json({
            message:
                "Food partner orders fetched successfully",

            orders: orders
        });

    } catch (error) {
        console.error(
            "Get Food Partner Orders Error:",
            error
        );

        return res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
}

// ======================================================
// UPDATE ORDER STATUS
// ======================================================

async function updateOrderStatus(req, res) {
    try {
        const orderId = req.params.id;
        const { status } = req.body;

        if (
            !mongoose.Types.ObjectId.isValid(orderId)
        ) {
            return res.status(400).json({
                message: "Invalid order ID"
            });
        }

        const validStatuses = [
            "pending",
            "confirmed",
            "preparing",
            "ready",
            "completed",
            "cancelled"
        ];

        if (!validStatuses.includes(status)) {
            return res.status(400).json({
                message:
                    "Invalid order status"
            });
        }

        const statusMessages = {
            confirmed: {
                title: "Order Confirmed",
                message:
                    "Your order has been confirmed by the food partner."
            },

            preparing: {
                title: "Order Preparing",
                message:
                    "Your order is now being prepared."
            },

            ready: {
                title: "Order Ready",
                message:
                    "Your order is ready for delivery."
            },

            completed: {
                title: "Order Completed",
                message:
                    "Your order has been completed successfully."
            },

            cancelled: {
                title: "Order Cancelled",
                message:
                    "Your order has been cancelled."
            }
        };

        if (status === "confirmed") {
            const order =
                await orderModel.findOneAndUpdate(
                    {
                        _id: orderId,

                        foodPartner:
                            req.foodPartner._id,

                        status: "pending"
                    },
                    {
                        status: "confirmed",

                        paymentStatus:
                            undefined
                    },
                    {
                        new: true,
                        runValidators: true
                    }
                );

            if (!order) {
                return res.status(404).json({
                    message:
                        "Order not found or already confirmed"
                });
            }

            if (
                order.paymentMethod === "online"
            ) {
                await orderModel.findByIdAndUpdate(
                    order._id,
                    {
                        paymentStatus: "paid"
                    }
                );

                order.paymentStatus = "paid";
            }

            await createNotification({
                recipientType: "user",
                recipient: order.user,
                title:
                    statusMessages.confirmed.title,
                message:
                    statusMessages.confirmed.message
            });

            return res.status(200).json({
                message:
                    "Order confirmed successfully",

                order: order
            });
        }

        const order =
            await orderModel.findOneAndUpdate(
                {
                    _id: orderId,

                    foodPartner:
                        req.foodPartner._id
                },
                {
                    status: status
                },
                {
                    new: true,
                    runValidators: true
                }
            );

        if (!order) {
            return res.status(404).json({
                message:
                    "Order not found"
            });
        }

        if (statusMessages[status]) {
            await createNotification({
                recipientType: "user",
                recipient: order.user,
                title:
                    statusMessages[status].title,
                message:
                    statusMessages[status].message
            });
        }

        return res.status(200).json({
            message:
                "Order status updated successfully",

            order: order
        });

    } catch (error) {
        console.error(
            "Update Order Status Error:",
            error
        );

        return res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
}

// ======================================================
// CANCEL ORDER
// ======================================================

async function cancelOrder(req, res) {
    try {
        const orderId = req.params.id;
        const userId = req.user._id;

        if (
            !mongoose.Types.ObjectId.isValid(orderId)
        ) {
            return res.status(400).json({
                message: "Invalid order ID"
            });
        }

        const order =
            await orderModel.findOne({
                _id: orderId,

                user: userId
            });

        if (!order) {
            return res.status(404).json({
                message:
                    "Order not found"
            });
        }

        if (order.status !== "pending") {
            return res.status(400).json({
                message:
                    "Order can only be cancelled while it is pending"
            });
        }

        order.status = "cancelled";

        if (order.paymentStatus === "paid") {
            order.paymentStatus = "refunded";
        }

        await order.save();

        await createNotification({
            recipientType: "user",
            recipient: userId,
            title: "Order Cancelled",
            message:
                "Your order has been cancelled successfully."
        });

        return res.status(200).json({
            message:
                "Order cancelled successfully",

            order: order
        });

    } catch (error) {
        console.error(
            "Cancel Order Error:",
            error
        );

        return res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
}

module.exports = {
    createOrder,
    getUserOrders,
    getFoodPartnerOrders,
    updateOrderStatus,
    cancelOrder
};