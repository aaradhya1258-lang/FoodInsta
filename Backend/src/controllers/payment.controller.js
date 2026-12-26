const paymentModel = require("../models/payment.model");
const orderModel = require("../models/order.model");
const mongoose = require("mongoose");

async function pay(req, res) {
    const session = await mongoose.startSession();

    session.startTransaction();

    try {
        const { orderId } = req.body;

        if (!mongoose.isValidObjectId(orderId)) {
            await session.abortTransaction();
            session.endSession();

            return res.status(400).json({
                message: "Invalid order ID",
            });
        }

        const order = await orderModel
            .findOne({
                _id: orderId,
                user: req.user._id,
            })
            .session(session);

        if (!order) {
            await session.abortTransaction();
            session.endSession();

            return res.status(404).json({
                message: "Order not found",
            });
        }

        if (order.paymentMethod !== "online") {
            await session.abortTransaction();
            session.endSession();

            return res.status(400).json({
                message: "This order uses cash on delivery",
            });
        }

        const payment = await paymentModel.findOneAndUpdate(
            {
                order: order._id,
            },
            {
                status: "paid",
                transactionId: `DEMO-${Date.now()}`,
            },
            {
                new: true,
                session,
            }
        );

        if (!payment) {
            await session.abortTransaction();
            session.endSession();

            return res.status(404).json({
                message: "Payment record not found",
            });
        }

        order.paymentStatus = "paid";

        await order.save({
            session,
        });

        await session.commitTransaction();
        session.endSession();

        return res.status(200).json({
            message: "Payment successful",
            payment,
            order,
        });
    } catch (error) {
        await session.abortTransaction();
        session.endSession();

        console.error("Payment Error:", error);

        return res.status(500).json({
            message: "Payment failed",
            error: error.message,
        });
    }
}

async function getUserPayments(req, res) {
    try {
        const payments = await paymentModel
            .find({
                user: req.user._id,
            })
            .populate({
                path: "order",
                populate: [
                    {
                        path: "foodPartner",
                        select: "name profileImage address",
                    },
                    {
                        path: "foodItems.food",
                        select: "name price video",
                    },
                ],
            })
            .sort({
                createdAt: -1,
            })
            .lean();

        return res.status(200).json({
            message: "Payments fetched successfully",
            payments,
        });
    } catch (error) {
        console.error("Get User Payments Error:", error);

        return res.status(500).json({
            message: "Failed to fetch payments",
            error: error.message,
        });
    }
}

module.exports = {
    pay,
    getUserPayments,
};



































































































