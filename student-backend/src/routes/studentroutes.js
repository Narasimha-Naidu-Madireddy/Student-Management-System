const express = require("express");
const router = express.Router();
const studentController = require("../controller/studentcontroller");

router.get(
    "/allstudents",
    studentController.getAllStudents
);

router.post(
    "/addstudent",
    studentController.addStudent
);

module.exports = router;