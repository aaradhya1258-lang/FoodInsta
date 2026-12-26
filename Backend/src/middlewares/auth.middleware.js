// middleware/auth.middleware.js

const foodPartnerModel =
    require("../models/foodpartner.model");

const userModel =
    require("../models/user.model");

const jwt =
    require("jsonwebtoken");


// ======================================================
// AUTH FOOD PARTNER
// ======================================================

async function authFoodPartnerMiddleware(
    req,
    res,
    next
) {

    try {

        // IMPORTANT:
        // Food Partner now uses foodPartnerToken
        const token =
            req.cookies?.foodPartnerToken;


        console.log(
            "========== FOOD PARTNER AUTH =========="
        );

        console.log(
            "Food Partner Token:",
            token
        );


        if (!token) {

            return res.status(401).json({

                message:
                    "Please login as food partner first",

            });

        }


        const decoded =
            jwt.verify(
                token,
                process.env.JWT_SECRET
            );


        console.log(
            "Decoded Food Partner JWT:",
            decoded
        );


        const foodPartner =
            await foodPartnerModel.findById(
                decoded.id
            );


        console.log(
            "Food Partner found:",
            foodPartner
                ? foodPartner._id
                : "NOT FOUND"
        );


        if (!foodPartner) {

            return res.status(401).json({

                message:
                    "Food partner not found",

            });

        }


        req.foodPartner =
            foodPartner;


        console.log(
            "Authenticated Food Partner:",
            req.foodPartner.name
        );


        next();


    } catch (err) {

        console.error(
            "Food partner authentication error:",
            err.message
        );


        return res.status(401).json({

            message:
                "Invalid or expired food partner token",

        });

    }

}


// ======================================================
// AUTH USER
// ======================================================

async function authUserMiddleware(
    req,
    res,
    next
) {

    try {

        // IMPORTANT:
        // User now uses userToken
        const token =
            req.cookies?.userToken;


        console.log(
            "========== USER AUTH =========="
        );

        console.log(
            "User Token:",
            token
        );


        if (!token) {

            return res.status(401).json({

                message:
                    "Please login as user first",

            });

        }


        const decoded =
            jwt.verify(
                token,
                process.env.JWT_SECRET
            );


        console.log(
            "Decoded User JWT:",
            decoded
        );


        const user =
            await userModel.findById(
                decoded.id
            );


        console.log(
            "Found user:",
            user
                ? user._id
                : "NOT FOUND"
        );


        if (!user) {

            return res.status(401).json({

                message:
                    "User not found",

            });

        }


        req.user =
            user;


        next();


    } catch (err) {

        console.error(
            "User authentication error:",
            err.message
        );


        return res.status(401).json({

            message:
                "Invalid or expired user token",

        });

    }

}


// ======================================================
// EXPORTS
// ======================================================

module.exports = {

    authFoodPartnerMiddleware,
    authUserMiddleware,

};