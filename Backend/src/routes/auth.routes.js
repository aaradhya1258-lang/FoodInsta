const express = require("express");

const authController =
    require("../controllers/auth.controller");

const upload =
    require("../middlewares/upload.middleware");

const router =
    express.Router();


// ======================================================
// USER ROUTES
// ======================================================

router.post(
    "/user/register",
    authController.registerUser
);


router.post(
    "/user/login",
    authController.loginUser
);


router.get(
    "/user/logout",
    authController.logoutUser
);


// ======================================================
// FOOD PARTNER ROUTES
// ======================================================

router.post(
    "/food-partner/register",
    upload.single("profileImage"),
    authController.registerFoodPartner
);


router.post(
    "/food-partner/login",
    authController.loginFoodPartner
);


router.get(
    "/food-partner/logout",
    authController.logoutFoodPartner
);


module.exports = router;