const express = require("express");

const {
    list,
    create,
    read
} = require("../controllers/notification.controller");

const {
    authUserMiddleware
} = require("../middlewares/auth.middleware");

const router = express.Router();

router.get(
    "/",
    authUserMiddleware,
    list
);

router.post(
    "/create",
    authUserMiddleware,
    create
);

router.patch(
    "/:id/read",
    authUserMiddleware,
    read
);

module.exports = router;