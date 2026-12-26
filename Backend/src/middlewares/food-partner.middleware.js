function authFoodPartnerMiddleware(req, res, next) {
    try {
        if (!req.user) {
            return res.status(401).json({
                message: "Authentication required"
            });
        }

        if (req.user.role !== "foodPartner") {
            return res.status(403).json({
                message: "Food partner access required"
            });
        }

        next();
    } catch (error) {
        res.status(500).json({
            message: "Food partner authorization failed",
            error: error.message
        });
    }
}

module.exports = {
    authFoodPartnerMiddleware
};