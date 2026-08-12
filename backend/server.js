const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const resumeRoute = require("./routes/resumeRoute");
const authRoute = require("./routes/authRoute");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/resume", resumeRoute);
app.use("/api/auth", authRoute);

app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "AI Job Matching Backend is running"
    });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Backend running on http://localhost:${PORT}`);
});