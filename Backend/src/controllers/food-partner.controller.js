const foodPartnerModel = require("../models/foodpartner.model");
const foodModel = require("../models/food.model");
const orderModel = require("../models/order.model")
const mongoose = require("mongoose");

async function getFoodPartnerById(req, res) {

    try {

        const foodPartnerId =
            req.params.id;


        if (
            !mongoose.Types.ObjectId.isValid(
                foodPartnerId
            )
        ) {
            return res.status(400).json({
                message:
                    "Invalid food partner ID"
            });
        }


        // ==============================================
        // GET FOOD PARTNER
        // ==============================================

        const foodPartner =
            await foodPartnerModel
                .findById(foodPartnerId)
                .select("-password");


        if (!foodPartner) {
            return res.status(404).json({
                message:
                    "Food partner not found"
            });
        }


        // ==============================================
        // GET FOOD ITEMS
        // ==============================================

        const foodItemsByFoodPartner =
            await foodModel
                .find({
                    foodPartner:
                        foodPartnerId
                })
                .sort({
                    createdAt: -1
                });


        // ==============================================
        // GET COMPLETED ORDERS
        // ==============================================

        const completedOrders =
            await orderModel.find({

                foodPartner:
                    foodPartnerId,

                status: "completed"

            });


        // ==============================================
        // TOTAL MEALS
        // ==============================================

        const totalMeals =
            completedOrders.reduce(
                (total, order) => {

                    return (
                        total +
                        (order.totalMeals || 0)
                    );

                },
                0
            );


        // ==============================================
        // UNIQUE CUSTOMERS
        // ==============================================

        const uniqueCustomers =
            new Set(

                completedOrders.map(
                    order =>
                        order.user.toString()
                )

            );


        const customersServed =
            uniqueCustomers.size;


        // ==============================================
        // RESPONSE
        // ==============================================

        return res.status(200).json({

            message:
                "Food partner retrieved successfully",

            foodPartner: {

                ...foodPartner.toObject(),

                totalMeals:
                    totalMeals,

                customersServed:
                    customersServed,

                foodItems:
                    foodItemsByFoodPartner
            }
        });


    } catch (error) {

        console.error(
            "Get Food Partner Error:",
            error
        );

        return res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
}

module.exports = {
  getFoodPartnerById,
};