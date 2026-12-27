import multer from "multer";
import path from "path";
import fs from "fs";

// Upload folder automatically create ho jayega
if (!fs.existsSync("uploads")) {
    fs.mkdirSync("uploads");
}

const storage = multer.diskStorage({

    destination: (req, file, cb) => {

        cb(null, "uploads/");

    },

    filename: (req, file, cb) => {

        const fileName =
            Date.now() + path.extname(file.originalname);

        // Browser compatible path
        file.path = `/uploads/${fileName}`;

        cb(null, fileName);

    }

});

const fileFilter = (req, file, cb) => {

    if (file.mimetype.startsWith("image/")) {

        cb(null, true);

    }

    else {

        cb(new Error("Only image files are allowed"), false);

    }

};

const upload = multer({

    storage,
    fileFilter,

    // SECURITY FIX: no size limit previously existed, so a client could
    // upload arbitrarily large files and exhaust disk space.
    limits: {
        fileSize: 5 * 1024 * 1024, // 5MB per file
        files: 10
    }

});

export default upload;