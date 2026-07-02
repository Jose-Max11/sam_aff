const Student = require("../models/Student");

// Create Student
exports.createStudent = async (req, res) => {

    try {

        const student = new Student(req.body);

        await student.save();

        res.status(201).json(student);

    } catch (error) {

        res.status(500).json({ message: error.message });

    }

};

// Get All Students
exports.getStudents = async (req, res) => {

    try {

        const students = await Student.find();

        res.json(students);

    } catch (error) {

        res.status(500).json({ message: error.message });

    }

};

// Update Student
exports.updateStudent = async (req, res) => {

    try {

        const updatedStudent = await Student.findByIdAndUpdate(

            req.params.id,

            req.body,

            { new: true }

        );

        res.json(updatedStudent);

    } catch (error) {

        res.status(500).json({ message: error.message });

    }

};

// Delete Student
exports.deleteStudent = async (req, res) => {

    try {

        await Student.findByIdAndDelete(req.params.id);

        res.json({
            message: "Student Deleted Successfully"
        });

    } catch (error) {

        res.status(500).json({ message: error.message });

    }

};