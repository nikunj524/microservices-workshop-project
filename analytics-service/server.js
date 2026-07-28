import express from "express";
import axios from "axios";

const app = express();
const PORT = 5000;

// API Gateway URL
const GATEWAY_URL = "http://localhost:8080/api";

// Home API
app.get("/", (req, res) => {
    res.send("Analytics Service is Running...");
});

// Report API
app.get("/report", async (req, res) => {
    try {

        // Get students
        const studentResponse = await axios.get(`${GATEWAY_URL}/students`);

        // Get courses
        const courseResponse = await axios.get(`${GATEWAY_URL}/courses`);

        res.json({
            generatedBy: "Analytics Service (Node.js)",
            students: studentResponse.data,
            courses: courseResponse.data
        });

    } catch (error) {

        res.status(500).json({
            message: "Unable to fetch data",
            error: error.message
        });

    }
});

app.listen(PORT, () => {
    console.log(`Analytics Service Running on http://localhost:${PORT}`);
});