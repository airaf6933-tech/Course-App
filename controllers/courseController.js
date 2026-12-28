
const Course = require("../models/Course");
const uploadToCloudinary = require("../config/uploadToCloudinary");

const addCourse = async (req, res) => {
    try {
        const { courseName, description, price, duration } = req.body;

        if (!courseName || !description || price === undefined || !duration) {
            return res.status(400).json({
                message: "Please provide all course details"
            });
        }

        if (!req.file) {
            return res.status(400).json({
                message: "Please upload a course image"
            });
        }

        const result = await uploadToCloudinary(req.file.buffer);

        const course = await Course.create({
            courseName,
            description,
            price,
            duration,
            image: result.secure_url,
            createdBy: req.user._id
        });

        res.status(201).json({
            message: "Course added successfully",
            course
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

const getAllCourses = async (req, res) => {
    try {
        const courses = await Course.find().populate("createdBy", "name email");

        res.status(200).json({ courses });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getCourseByName = async (req, res) => {
    try {
        const course = await Course.findOne({
            courseName: req.params.courseName
        }).populate("createdBy", "name email");

        if (!course) {
            return res.status(404).json({
                message: "Course not found"
            });
        }

        res.status(200).json({ course });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const updateCourse = async (req, res) => {
    try {
        const course = await Course.findById(req.params.id);

        if (!course) {
            return res.status(404).json({
                message: "Course not found"
            });
        }

        if (course.createdBy.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                message: "You cannot update this course"
            });
        }

        const { courseName, description, price, duration } = req.body;

        if (courseName) course.courseName = courseName;
        if (description) course.description = description;
        if (price !== undefined) course.price = price;
        if (duration) course.duration = duration;

        if (req.file) {
            const result = await uploadToCloudinary(req.file.buffer);
            course.image = result.secure_url;
        }

        await course.save();

        res.status(200).json({
            message: "Course updated successfully",
            course
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const deleteCourse = async (req, res) => {
    try {
        const course = await Course.findById(req.params.id);

        if (!course) {
            return res.status(404).json({
                message: "Course not found"
            });
        }

        if (course.createdBy.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                message: "You cannot delete this course"
            });
        }

        await course.deleteOne();

        res.status(200).json({
            message: "Course deleted successfully"
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    addCourse,
    getAllCourses,
    getCourseByName,
    updateCourse,
    deleteCourse
};