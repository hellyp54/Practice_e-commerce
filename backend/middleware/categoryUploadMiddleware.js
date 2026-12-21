const multer = require("multer");
const path = require("path");
const fs = require("fs");

// CATEGORY IMAGE DIRECTORY
const uploadPath = path.join(
    __dirname,
    "..",
    "uploads",
    "categories"
);

// CREATE FOLDER IF NOT EXISTS
if (!fs.existsSync(uploadPath)) {
    fs.mkdirSync(uploadPath, { recursive: true });
}

// STORAGE CONFIGURATION
const storage = multer.diskStorage({

    destination: (req, file, cb) => {
        cb(null, uploadPath);
    },

    filename: (req, file, cb) => {

        const uniqueName =
            Date.now() +
            "-" +
            file.originalname.replace(/\s+/g, "-");

        cb(null, uniqueName);

    }

});

// IMAGE VALIDATION
const fileFilter = (req, file, cb) => {

    const allowedTypes = [
        "image/jpeg",
        "image/png",
        "image/webp",
        "image/avif"
    ];

    if (allowedTypes.includes(file.mimetype)) {
        cb(null, true);
    } else {
        cb(new Error("Only JPG, PNG, WEBP and AVIF images are allowed"));
    }

};

// MULTER CONFIGURATION
const upload = multer({

    storage,

    fileFilter,

    limits: {
        fileSize: 5 * 1024 * 1024
    }

});

module.exports = upload;