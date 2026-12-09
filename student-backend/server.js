require("dotenv").config();
const express = require("express");
const studentRoutes = require("./src/routes/studentroutes");
const cors = require("cors");
const { connectDB } = require("./src/config/db");

const app = express();

app.use(express.json());
app.use(cors());

app.use("/", studentRoutes);

app.get("/", (req, res) => {
    res.send("API is running...");
});

const PORT = process.env.PORT || 5000;

async function startServer() {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    } catch (err) {
        console.error("Server startup failed:", err.message);
        process.exit(1);
    }
}

startServer();