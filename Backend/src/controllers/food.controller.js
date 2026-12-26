const foodModel = require("../models/food.model");
const storageService = require("../services/storage.service");
const { v4: uuid } = require("uuid");


// ======================================================
// CREATE FOOD
// ======================================================

async function createFood(req, res) {
    try {
        console.log("========== CREATE FOOD ==========");

        // --------------------------------------------------
        // CHECK REQUEST BODY
        // --------------------------------------------------

        console.log("Request body:", req.body);

        if (!req.body.name || !req.body.name.trim()) {
            return res.status(400).json({
                message: "Food name is required",
            });
        }


        // --------------------------------------------------
        // CHECK PRICE
        // --------------------------------------------------

        const price = Number(req.body.price);

        if (
            req.body.price === undefined ||
            req.body.price === "" ||
            !Number.isFinite(price) ||
            price < 0
        ) {
            return res.status(400).json({
                message: "Valid food price is required",
            });
        }


        // --------------------------------------------------
        // CHECK VIDEO
        // --------------------------------------------------

        console.log("Uploaded file:", req.file);

        if (!req.file) {
            return res.status(400).json({
                message: "No video uploaded",
            });
        }


        // --------------------------------------------------
        // CHECK FOOD PARTNER
        // --------------------------------------------------

        console.log("Food partner:", req.foodPartner);

        if (!req.foodPartner || !req.foodPartner._id) {
            return res.status(401).json({
                message: "Food partner authentication required",
            });
        }


        // --------------------------------------------------
        // FILE INFORMATION
        // --------------------------------------------------

        console.log(
            "Original file:",
            req.file.originalname
        );

        console.log(
            "Multer path:",
            req.file.path
        );

        console.log(
            "Mimetype:",
            req.file.mimetype
        );

        console.log(
            "Size:",
            req.file.size
        );


        // --------------------------------------------------
        // CREATE UNIQUE FILE NAME
        // --------------------------------------------------

        const fileName = uuid();

        console.log(
            "Generated file name:",
            fileName
        );


        // --------------------------------------------------
        // UPLOAD VIDEO TO CLOUDINARY
        // --------------------------------------------------

        console.log(
            "Starting Cloudinary video upload..."
        );

        const videoUrl =
            await storageService.uploadVideo(
                req.file.path,
                fileName
            );


        console.log(
            "========== VIDEO URL RECEIVED =========="
        );

        console.log(
            "Video URL:",
            videoUrl
        );

        console.log(
            "Video URL type:",
            typeof videoUrl
        );


        // --------------------------------------------------
        // CHECK VIDEO URL
        // --------------------------------------------------

        if (!videoUrl) {
            return res.status(500).json({
                message: "Video upload failed",
                error:
                    "Cloudinary did not return a video URL",
            });
        }


        // --------------------------------------------------
        // CREATE FOOD IN MONGODB
        // --------------------------------------------------

        const food =
            await foodModel.create({

                name:
                    req.body.name.trim(),

                description:
                    req.body.description || "",

                // SAVE PRICE
                price: price,

                video:
                    videoUrl,

                foodPartner:
                    req.foodPartner._id,
            });


        // --------------------------------------------------
        // SUCCESS
        // --------------------------------------------------

        console.log(
            "Food saved to MongoDB:",
            food._id
        );


        return res.status(201).json({

            message:
                "Food item created successfully",

            food: {

                _id:
                    food._id,

                name:
                    food.name,

                description:
                    food.description,

                price:
                    food.price,

                video:
                    food.video,

                foodPartner:
                    food.foodPartner,

            },

        });

    } catch (err) {

        console.error(
            "========== CREATE FOOD ERROR =========="
        );

        console.error(err);


        return res.status(500).json({

            message:
                "Failed to create food",

            error:
                err.message,

        });

    }
}


// ======================================================
// GET FOOD ITEMS
// ======================================================

async function getFoodItems(req, res) {

    try {

        const { partnerId } =
            req.query;


        // ---------------------------------------------
        // BUILD QUERY
        // ---------------------------------------------

        const query = {};


        if (partnerId) {

            query.foodPartner =
                partnerId;

        }


        // ---------------------------------------------
        // FETCH FOOD ITEMS
        // ---------------------------------------------

        const foodItems =
            await foodModel

                .find(query)

                .populate(
                    "foodPartner",
                    "name contactName profileImage address"
                )

                .sort({
                    createdAt: -1
                });


        // ---------------------------------------------
        // CURRENT USER
        // ---------------------------------------------

        const userId =
            req.user?._id;


        // ---------------------------------------------
        // ADD LIKE + COMMENT COUNTS
        // ---------------------------------------------

        const Like =
            require("../models/likes.model");


        const processedFoodItems =
            await Promise.all(

                foodItems.map(
                    async (food) => {

                        // ---------------------------------
                        // TOTAL LIKES
                        // ---------------------------------

                        const likeCount =
                            await Like.countDocuments({

                                food:
                                    food._id,

                            });


                        // ---------------------------------
                        // IS CURRENT USER LIKING?
                        // ---------------------------------

                        let isLiked =
                            false;


                        if (userId) {

                            const userLike =
                                await Like.findOne({

                                    user:
                                        userId,

                                    food:
                                        food._id,

                                });


                            isLiked =
                                !!userLike;

                        }


                        // ---------------------------------
                        // TOTAL COMMENTS
                        // ---------------------------------

                        const commentsCount =
                            Array.isArray(
                                food.comments
                            )
                                ? food.comments.length
                                : 0;


                        // ---------------------------------
                        // RETURN FOOD
                        // ---------------------------------

                        return {

                            ...food.toObject(),

                            // PRICE IS INCLUDED AUTOMATICALLY
                            // FROM food.toObject()

                            likeCount,

                            isLiked,

                            commentsCount,

                        };

                    }
                )

            );


        return res.status(200).json({

            message:
                "Food items fetched successfully",

            foodItems:
                processedFoodItems,

        });


    } catch (err) {

        console.error(
            "Error fetching food items:",
            err
        );


        return res.status(500).json({

            message:
                "Failed to fetch food items",

            error:
                err.message,

        });

    }

}


// ======================================================
// EXPORT
// ======================================================

module.exports = {

    createFood,

    getFoodItems,

};