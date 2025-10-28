# Notes:

## npm install
- Quill (React wrapper)
npm install react-quill
- HTML parser
npm install html-react-parser
-Cloudinary
npm install cloudinary

## On going questions
#### Images
- is it worth it to try and crop the images at upload? or just rely on how we style later. 
- might be smart to have it at least on the profile picture

## Archive
### old multer code 

const express = require("express");
const multer = require("multer");
const { v2: cloudinary } = require("cloudinary");
const fs = require("fs");
require("dotenv").config();

const router = express.Router()
const upload = multer({ dest: "uploads/" });

cloudinary.config({
cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
api_key: process.env.CLOUDINARY_API_KEY,
api_secret: process.env.CLOUDINARY_API_SECRET,
});

router.post("/upload", upload.single("image"), async (req, res) => {
try {
    const result = await cloudinary.uploader.upload(req.file.path);
    fs.unlinkSync(req.file.path);  // clean up temp file

    res.json({ url: result.secure_url });
} catch (error) {
    console.error("Cloudinary upload error:", error);
    res.status(500).json({ error: "Image upload failed" });
}
});

module.exports = router;