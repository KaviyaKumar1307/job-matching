const express = require("express");

const multer = require("multer");

const {
    analyzeResume
} = require("../controllers/resumeController");


const router = express.Router();


// ------------------------------------
// Multer configuration
// ------------------------------------

const storage = multer.diskStorage({

    destination: function (req, file, cb) {

        cb(null, "uploads/");

    },

    filename: function (req, file, cb) {

        const uniqueName =
            Date.now() + "-" + file.originalname;

        cb(null, uniqueName);

    }

});


const upload = multer({
    storage: storage
});


// ------------------------------------
// Analyze resume
// ------------------------------------

router.post(
    "/analyze",
    upload.single("resume"),
    analyzeResume
);


module.exports = router;