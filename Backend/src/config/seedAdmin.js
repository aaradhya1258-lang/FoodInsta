require("dotenv").config();

const bcrypt = require("bcryptjs");
const mongoose = require("mongoose");
const userModel = require("../models/user.model");

(async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);

        const email = (process.env.ADMIN_EMAIL || "").toLowerCase();
        const password = process.env.ADMIN_PASSWORD || "";

        if (!email || !password) {
            throw new Error(
                "Set ADMIN_EMAIL and ADMIN_PASSWORD in .env"
            );
        }

        const hash = await bcrypt.hash(password, 12);

        await userModel.findOneAndUpdate(
            { email },
            {
                fullName: "Platform Admin",
                email,
                password: hash,
                role: "admin"
            },
            {
                upsert: true,
                new: true,
                setDefaultsOnInsert: true
            }
        );

        console.log("Admin account ready");

        await mongoose.disconnect();
    } catch (error) {
        console.error(error);
        await mongoose.disconnect();
        process.exit(1);
    }
})();