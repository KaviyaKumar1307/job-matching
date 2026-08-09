const fs = require("fs");
const axios = require("axios");
const FormData = require("form-data");


// ------------------------------------
// Analyze Resume
// ------------------------------------

const analyzeResume = async (req, res) => {

    try {

        // Check file

        if (!req.file) {

            return res.status(400).json({
                success: false,
                message: "Resume PDF is required"
            });

        }


        console.log(
            "Resume received:",
            req.file.originalname
        );


        // --------------------------------
        // Create FormData
        // --------------------------------

        const formData = new FormData();

        formData.append(
            "file",
            fs.createReadStream(req.file.path)
        );


        // --------------------------------
        // Send to Python ML service
        // --------------------------------

        const response = await axios.post(

            `${process.env.ML_SERVICE_URL}/analyze-resume`,

            formData,

            {
                headers: {
                    ...formData.getHeaders()
                },

                maxBodyLength: Infinity
            }

        );


        // --------------------------------
        // Delete temporary file
        // --------------------------------

        fs.unlink(
            req.file.path,
            (error) => {

                if (error) {

                    console.log(
                        "File deletion error:",
                        error.message
                    );

                }

            }
        );


        // --------------------------------
        // Return ML result
        // --------------------------------

        res.json({

            success: true,

            data: response.data

        });


    } catch (error) {

        console.error(
            "Resume analysis error:",
            error.message
        );


        // Delete uploaded file if
        // something failed

        if (req.file) {

            fs.unlink(
                req.file.path,
                () => {}
            );

        }


        res.status(500).json({

            success: false,

            message: "Resume analysis failed",

            error: error.message

        });

    }

};


module.exports = {
    analyzeResume
};