
const cloudinary = require("./cloudinary");
const { Readable } = require("stream");

const uploadToCloudinary = (fileBuffer) => {
    return new Promise((resolve, reject) => {
        const uploadStream = cloudinary.uploader.upload_stream(
            { folder: "course-images" },
            (error, result) => {
                if (error) {
                    return reject(error);
                }

                resolve(result);
            }
        );

        Readable.from(fileBuffer).pipe(uploadStream);
    });
};

module.exports = uploadToCloudinary;
