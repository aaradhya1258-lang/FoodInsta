
const express = require("express");

const foodPartnerController = require("../controllers/food-partner.controller");

const router = express.Router();

// GET FOOD PARTNER STORE PROFILE
// GET /api/food-partner/:id
// PUBLIC ROUTE

router.get(
  "/:id",
  foodPartnerController.getFoodPartnerById
);

module.exports = router;
