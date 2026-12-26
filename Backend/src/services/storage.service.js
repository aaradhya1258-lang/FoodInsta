const cloudinary = require("cloudinary").v2;

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
});


// ======================================================
// UPLOAD IMAGE
// ======================================================

async function uploadImage(filePath, fileName) {
    try {
        const result = await cloudinary.uploader.upload(filePath, {
            folder: "food-app/profile-images",
            public_id: fileName,
            resource_type: "image",
        });

        console.log("Cloudinary image uploaded:");
        console.log(result);

        return result.secure_url;

    } catch (error) {
        console.error("Cloudinary image upload error:", error);
        throw error;
    }
}


// ======================================================
// UPLOAD VIDEO
// ======================================================

async function uploadVideo(filePath, fileName) {
    try {
        console.log("========== CLOUDINARY VIDEO UPLOAD ==========");
        console.log("File path:", filePath);
        console.log("File name:", fileName);

        const result = await cloudinary.uploader.upload(
            filePath,
            {
                folder: "food-app/videos",
                public_id: fileName,
                resource_type: "video",
            }
        );

        console.log("========== CLOUDINARY VIDEO RESULT ==========");
        console.dir(result, { depth: null });

        if (!result || !result.secure_url) {
            throw new Error(
                "Cloudinary did not return a secure video URL"
            );
        }

        console.log("Cloudinary video URL:");
        console.log(result.secure_url);

        return result.secure_url;

    } catch (error) {
        console.error("========== CLOUDINARY VIDEO ERROR ==========");
        console.error(error);

        throw error;
    }
}


// ======================================================
// EXPORT
// ======================================================

module.exports = {
    uploadImage,
    uploadVideo,
};