const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const resumeRoute = require("./routes/resumeRoute");

dotenv.config();

const app = express();


// ------------------------------------
// Middleware
// ------------------------------------

app.use(cors());

app.use(express.json());


// ------------------------------------
// Routes
// ------------------------------------

app.use("/api/resume", resumeRoute);


// ------------------------------------
// Test route
// ------------------------------------

app.get("/", (req, res) => {

    res.json({
        success: true,
        message: "AI Job Matching Backend is running"
    });

});


// ------------------------------------
// Server
// ------------------------------------

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {

    console.log(
        `Backend running on http://localhost:${PORT}`
    );

});