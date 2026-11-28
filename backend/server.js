const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const path = require('path');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/cis3339_homework1';
mongoose.connect(MONGODB_URI)
    .then(() => console.log('Connected to MongoDB'))
    .catch(err => console.error('MongoDB connection error:', err));

// Define Schemas and Models
const studentSchema = new mongoose.Schema({
    name: { type: String, required: true },
    id: { type: String, required: true, unique: true },
    phone: { type: String, required: true },
    zip: { type: String, required: true }
});

const courseSchema = new mongoose.Schema({
    courseId: { type: String, required: true, unique: true },
    courseName: { type: String, required: true }
});

const enrollmentSchema = new mongoose.Schema({
    studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true },
    courseId: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true }
});
enrollmentSchema.index({ studentId: 1, courseId: 1 }, { unique: true });

const Student = mongoose.model('Student', studentSchema);
const Course = mongoose.model('Course', courseSchema);
const Enrollment = mongoose.model('Enrollment', enrollmentSchema);

// --- Student Endpoints ---
app.post('/find-student', async (req, res) => {
    try {
        const { name } = req.body;
        if (!name) return res.status(400).send({ error: 'Student name is required' });
        const student = await Student.findOne({ name });
        if (!student) return res.status(404).send({ error: 'Student not found' });
        res.send(student);
    } catch (error) {
        res.status(500).send({ error: 'Internal server error' });
    }
});

app.post('/add-student', async (req, res) => {
    try {
        const { name, id, phone, zip } = req.body;
        if (!name || !id || !phone || !zip) {
            return res.status(400).send({ error: 'All fields are required' });
        }
        const existing = await Student.findOne({ id });
        if (existing) {
            return res.status(400).send({ error: 'Student ID already exists' });
        }
        const newStudent = new Student({ name, id, phone, zip });
        await newStudent.save();
        res.status(201).send({ message: 'Student added successfully', student: newStudent });
    } catch (error) {
        res.status(500).send({ error: 'Internal server error' });
    }
});

app.post('/delete-student', async (req, res) => {
    try {
        const { name } = req.body;
        const student = await Student.findOneAndDelete({ name });
        if (!student) return res.status(404).send({ error: 'Student not found' });
        await Enrollment.deleteMany({ studentId: student._id });
        res.send({ message: 'Student deleted successfully', student });
    } catch (error) {
        res.status(500).send({ error: 'Internal server error' });
    }
});

// --- Course Endpoints ---
app.get('/courses', async (req, res) => {
    try {
        const courses = await Course.find();
        res.send(courses);
    } catch (error) {
        res.status(500).send({ error: 'Internal server error' });
    }
});

app.post('/add-course', async (req, res) => {
    try {
        const { courseId, courseName } = req.body;
        if (!courseId || !courseName) return res.status(400).send({ error: 'All fields required' });
        const existing = await Course.findOne({ courseId });
        if (existing) return res.status(400).send({ error: 'Course ID already exists' });
        
        const course = new Course({ courseId, courseName });
        await course.save();
        res.status(201).send({ message: 'Course added successfully', course });
    } catch (error) {
        res.status(500).send({ error: 'Internal server error' });
    }
});

app.post('/delete-course', async (req, res) => {
    try {
        const { courseId } = req.body;
        const course = await Course.findOneAndDelete({ courseId });
        if (!course) return res.status(404).send({ error: 'Course not found' });
        await Enrollment.deleteMany({ courseId: course._id });
        res.send({ message: 'Course deleted successfully' });
    } catch (error) {
        res.status(500).send({ error: 'Internal server error' });
    }
});

// --- Enrollment Endpoints ---
app.get('/students', async (req, res) => {
    try {
        const students = await Student.find();
        res.send(students);
    } catch (error) {
        res.status(500).send({ error: 'Internal server error' });
    }
});

app.post('/enroll', async (req, res) => {
    try {
        const { studentId, courseId } = req.body;
        const existing = await Enrollment.findOne({ studentId, courseId });
        if (existing) return res.status(400).send({ error: 'Student already enrolled in this course' });

        const enrollment = new Enrollment({ studentId, courseId });
        await enrollment.save();
        res.status(201).send({ message: 'Enrolled successfully' });
    } catch (error) {
        res.status(500).send({ error: 'Internal server error' });
    }
});

app.post('/course-roster', async (req, res) => {
    try {
        const { courseId } = req.body;
        const enrollments = await Enrollment.find({ courseId }).populate('studentId');
        const students = enrollments.map(e => e.studentId);
        res.send(students);
    } catch (error) {
        res.status(500).send({ error: 'Internal server error' });
    }
});

// Serve frontend production build
const frontendDist = path.join(__dirname, '../frontend/dist');
app.use(express.static(frontendDist));

app.get(/.*/, (req, res) => {
    res.sendFile(path.join(frontendDist, 'index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
