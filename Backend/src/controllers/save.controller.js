
const saveModel = require("../models/save.model");
const foodModel = require("../models/food.model");

// ======================================================
// GET SAVED VIDEOS
// ======================================================

const getSavedVideos = async (req, res) => {
  try {
    const userId = req.user._id;

    const savedFoods = await saveModel.find({
      user: userId,
    })
      .populate({
        path: "food",
        populate: {
          path: "foodPartner",
        },
      })
      .lean();

    return res.status(200).json({
      success: true,
      savedFoods: savedFoods.filter(
        (item) => item.food !== null
      ),
    });

  } catch (error) {
    console.error("Error in getSavedVideos:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch saved videos",
      error: error.message,
    });
  }
};

// ======================================================
// SAVE A VIDEO
// ======================================================

const addSavedVideo = async (req, res) => {
  try {
    const userId = req.user._id;
    const { foodId } = req.body;

    if (!foodId) {
      return res.status(400).json({
        success: false,
        message: "foodId is required",
      });
    }

    const food = await foodModel.findById(foodId);

    if (!food) {
      return res.status(404).json({
        success: false,
        message: "Food video not found",
      });
    }

    const existingSave = await saveModel.findOne({
      user: userId,
      food: foodId,
    });

    if (existingSave) {
      return res.status(409).json({
        success: false,
        message: "Video is already saved",
      });
    }

    const newSave = await saveModel.create({
      user: userId,
      food: foodId,
    });

    return res.status(201).json({
      success: true,
      message: "Video saved successfully",
      save: newSave,
    });

  } catch (error) {
    console.error("Error in addSavedVideo:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to save video",
      error: error.message,
    });
  }
};

// ======================================================
// REMOVE SAVED VIDEO
// ======================================================

const removeSavedVideo = async (req, res) => {
  try {
    const userId = req.user._id;
    const { foodId } = req.params;

    const deletedSave = await saveModel.findOneAndDelete({
      user: userId,
      food: foodId,
    });

    if (!deletedSave) {
      return res.status(404).json({
        success: false,
        message: "Saved video not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Video removed from saved list",
    });

  } catch (error) {
    console.error("Error in removeSavedVideo:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to remove video",
      error: error.message,
    });
  }
};

// ======================================================
// EXPORTS
// ======================================================

module.exports = {
  getSavedVideos,
  addSavedVideo,
  removeSavedVideo,
};
