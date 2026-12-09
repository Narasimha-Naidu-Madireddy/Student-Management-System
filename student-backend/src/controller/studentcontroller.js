const { connectDB } = require("../config/db");

async function getAllStudents(req, res) {
    try {
        const db = await connectDB();

        const students = await db
            .collection("studentinfo")
            .find({})
            .toArray();

        res.json({
            total: students.length,
            students,
        });
    } catch (err) {
        res.status(500).json({
            message: "Internal server error",
        });
    }
}

// ADD THIS FUNCTION
async function addStudent(req, res) {
    try {
        const db = await connectDB();

        const result = await db
            .collection("studentinfo")
            .insertOne(req.body);

        res.status(201).json({
            message: "Student Added Successfully",
            id: result.insertedId,
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({
            message: "Error adding student",
        });
    }
}

module.exports = {
    getAllStudents,
    addStudent,
};