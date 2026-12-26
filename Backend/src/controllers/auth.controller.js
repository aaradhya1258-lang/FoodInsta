const userModel = require("../models/user.model");
const foodPartnerModel = require("../models/foodpartner.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { uploadImage } = require("../services/storage.service");


// ======================================================
// COOKIE OPTIONS
// ======================================================

const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
};


// ======================================================
// USER REGISTER
// ======================================================

async function registerUser(req, res) {
    try {

        const {
            fullName,
            email,
            password,
        } = req.body;


        const isUserAlreadyExists =
            await userModel.findOne({ email });


        if (isUserAlreadyExists) {
            return res.status(400).json({
                message: "User already exists",
            });
        }


        const hashedPassword =
            await bcrypt.hash(password, 10);


        const user =
            await userModel.create({
                fullName,
                email,
                password: hashedPassword,
            });


        const token =
            jwt.sign(
                { id: user._id },
                process.env.JWT_SECRET
            );


        // IMPORTANT:
        // User gets a separate cookie
        res.cookie(
            "userToken",
            token,
            cookieOptions
        );


        return res.status(201).json({

            message:
                "User registered successfully",

            user: {
                _id: user._id,
                email: user.email,
                fullName: user.fullName,
            },

        });

    } catch (err) {

        console.error(
            "User Registration Error:",
            err
        );


        return res.status(500).json({
            message: "Server error",
            error: err.message,
        });

    }
}


// ======================================================
// USER LOGIN
// ======================================================

async function loginUser(req, res) {
    try {

        const {
            email,
            password,
        } = req.body;


        const user =
            await userModel.findOne({
                email,
            });


        if (!user) {
            return res.status(400).json({
                message: "Invalid credentials",
            });
        }


        if (!user.password) {
            return res.status(400).json({
                message: "Invalid credentials",
            });
        }


        const isMatch =
            await bcrypt.compare(
                password,
                user.password
            );


        if (!isMatch) {
            return res.status(400).json({
                message: "Invalid credentials",
            });
        }


        const token =
            jwt.sign(
                { id: user._id },
                process.env.JWT_SECRET
            );


        // IMPORTANT:
        // User uses userToken
        res.cookie(
            "userToken",
            token,
            cookieOptions
        );


        return res.status(200).json({

            message: "Login successful",

            user: {
                _id: user._id,
                email: user.email,
                fullName: user.fullName,
            },

        });

    } catch (err) {

        console.error(
            "User Login Error:",
            err
        );


        return res.status(500).json({
            message: "Server error",
            error: err.message,
        });

    }
}


// ======================================================
// USER LOGOUT
// ======================================================

function logoutUser(req, res) {

    res.clearCookie(
        "userToken",
        cookieOptions
    );


    return res.status(200).json({

        message:
            "User logged out successfully",

    });

}


// ======================================================
// FOOD PARTNER REGISTER
// ======================================================

async function registerFoodPartner(req, res) {
    try {

        const {
            name,
            contactName,
            phone,
            email,
            password,
            address,
            profileImage,
        } = req.body;


        const isAccountAlreadyExists =
            await foodPartnerModel.findOne({
                email,
            });


        if (isAccountAlreadyExists) {

            return res.status(400).json({

                message:
                    "Food partner account already exists",

            });

        }


        const hashedPassword =
            await bcrypt.hash(password, 10);


        let profileImageUrl =
            profileImage ||
            "/photos/crave-corner.jpg";


        if (req.file) {

            profileImageUrl =
                await uploadImage(
                    req.file.path,
                    email
                );

        }


        const foodPartner =
            await foodPartnerModel.create({

                name,
                contactName,
                phone,
                email,
                password: hashedPassword,
                address,
                profileImage:
                    profileImageUrl,

            });


        const token =
            jwt.sign(
                { id: foodPartner._id },
                process.env.JWT_SECRET
            );


        // IMPORTANT:
        // Food Partner gets a separate cookie
        res.cookie(
            "foodPartnerToken",
            token,
            cookieOptions
        );


        return res.status(201).json({

            message:
                "Food Partner registered successfully",

            foodPartner: {

                _id:
                    foodPartner._id,

                name:
                    foodPartner.name,

                contactName:
                    foodPartner.contactName,

                phone:
                    foodPartner.phone,

                email:
                    foodPartner.email,

                address:
                    foodPartner.address,

                profileImage:
                    foodPartner.profileImage,

            },

        });

    } catch (err) {

        console.error(
            "Food Partner Registration Error:",
            err
        );


        return res.status(500).json({

            message: "Server error",

            error: err.message,

        });

    }
}


// ======================================================
// FOOD PARTNER LOGIN
// ======================================================

async function loginFoodPartner(req, res) {
    try {

        const {
            email,
            password,
        } = req.body;


        const foodPartner =
            await foodPartnerModel.findOne({
                email,
            });


        if (!foodPartner) {

            return res.status(400).json({

                message:
                    "Invalid credentials",

            });

        }


        if (!foodPartner.password) {

            return res.status(400).json({

                message:
                    "Invalid credentials",

            });

        }


        const isMatch =
            await bcrypt.compare(
                password,
                foodPartner.password
            );


        if (!isMatch) {

            return res.status(400).json({

                message:
                    "Invalid credentials",

            });

        }


        const token =
            jwt.sign(
                { id: foodPartner._id },
                process.env.JWT_SECRET
            );


        // IMPORTANT:
        // Food Partner uses foodPartnerToken
        res.cookie(
            "foodPartnerToken",
            token,
            cookieOptions
        );


        return res.status(200).json({

            message:
                "Login successful",

            foodPartner: {

                _id:
                    foodPartner._id,

                name:
                    foodPartner.name,

                email:
                    foodPartner.email,

                profileImage:
                    foodPartner.profileImage,

            },

        });

    } catch (err) {

        console.error(
            "Food Partner Login Error:",
            err
        );


        return res.status(500).json({

            message: "Server error",

            error: err.message,

        });

    }
}


// ======================================================
// FOOD PARTNER LOGOUT
// ======================================================

function logoutFoodPartner(req, res) {

    res.clearCookie(
        "foodPartnerToken",
        cookieOptions
    );


    return res.status(200).json({

        message:
            "Food partner logged out successfully",

    });

}


// ======================================================
// EXPORTS
// ======================================================

module.exports = {

    registerUser,
    loginUser,
    logoutUser,

    registerFoodPartner,
    loginFoodPartner,
    logoutFoodPartner,

};