
const express = require("express");
const router = express.Router();

const {
    addCourse,
    getAllCourses,
    getCourseByName,
    updateCourse,
    deleteCourse
} = require("../controllers/courseController");

const authMiddleware = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

router.post("/add", authMiddleware, upload.single("image"), addCourse);

router.get("/all", getAllCourses);

router.get("/:courseName", getCourseByName);

router.put("/update/:id", authMiddleware, upload.single("image"), updateCourse);

router.delete("/delete/:id", authMiddleware, deleteCourse);

module.exports = router;
