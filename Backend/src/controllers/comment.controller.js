const foodModel = require("../models/food.model");

// ======================================================
// GET COMMENTS
// GET /api/food/:foodId/comments
// ======================================================

async function getComments(req, res) {
    try {
        const { foodId } = req.params;

        const food = await foodModel
            .findById(foodId)
            .populate(
                "comments.user",
                "name username"
            );

        if (!food) {
            return res.status(404).json({
                message: "Food item not found",
            });
        }

        return res.status(200).json({
            message: "Comments fetched successfully",
            comments: food.comments || [],
        });

    } catch (error) {
        console.error("Get Comments Error:", error);

        return res.status(500).json({
            message: "Failed to fetch comments",
            error: error.message,
        });
    }
}


// ======================================================
// ADD COMMENT
// POST /api/food/:foodId/comments
// ======================================================

async function addComment(req, res) {
    try {
        const { foodId } = req.params;
        const { text } = req.body;

        // ---------------------------------------------
        // CHECK COMMENT TEXT
        // ---------------------------------------------

        if (!text || !text.trim()) {
            return res.status(400).json({
                message: "Comment cannot be empty",
            });
        }

        // ---------------------------------------------
        // CHECK USER
        // ---------------------------------------------

        if (!req.user || !req.user._id) {
            return res.status(401).json({
                message: "User authentication required",
            });
        }

        // ---------------------------------------------
        // FIND FOOD
        // ---------------------------------------------

        const food = await foodModel.findById(foodId);

        if (!food) {
            return res.status(404).json({
                message: "Food item not found",
            });
        }

        // ---------------------------------------------
        // ADD COMMENT
        // ---------------------------------------------

        food.comments.push({
            user: req.user._id,
            text: text.trim(),
        });

        await food.save();

        // ---------------------------------------------
        // GET NEW COMMENT WITH USER DETAILS
        // ---------------------------------------------

        const updatedFood = await foodModel
            .findById(foodId)
            .populate(
                "comments.user",
                "name username"
            );

        const addedComment =
            updatedFood.comments[
                updatedFood.comments.length - 1
            ];

        return res.status(201).json({
            message: "Comment added successfully",
            comment: addedComment,
        });

    } catch (error) {
        console.error("Add Comment Error:", error);

        return res.status(500).json({
            message: "Failed to add comment",
            error: error.message,
        });
    }
}

// DELETE COMMENT
const deleteComment = async (req, res) => {
    try {
        const { foodId, commentId } = req.params;
        const userId = req.user._id;

        const food = await foodModel.findById(foodId);

        if (!food) {
            return res.status(404).json({
                message: "Food video not found",
            });
        }

        const comment = food.comments.id(commentId);

        if (!comment) {
            return res.status(404).json({
                message: "Comment not found",
            });
        }

        // Only the person who posted the comment can delete it
        if (comment.user.toString() !== userId.toString()) {
            return res.status(403).json({
                message: "You can only delete your own comment",
            });
        }

        comment.deleteOne();

        await food.save();

        return res.status(200).json({
            success: true,
            message: "Comment deleted successfully",
        });

    } catch (error) {
        console.error("Delete comment error:", error);

        return res.status(500).json({
            success: false,
            message: "Server error while deleting comment",
            error: error.message,
        });
    }
};


module.exports = {
    getComments,
    addComment,
    deleteComment
};