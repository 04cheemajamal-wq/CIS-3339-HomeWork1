import { defineStore } from 'pinia';
import { ref } from 'vue';
import axios from 'axios';

const API_BASE = 'http://localhost:3000';

export const useAppStore = defineStore('app', () => {
    const students = ref([]);
    const courses = ref([]);
    const searchResult = ref(null);
    const roster = ref([]);

    const fetchStudents = async () => {
        try {
            const res = await axios.get(`${API_BASE}/students`);
            students.value = res.data;
        } catch (err) {
            console.error('Error fetching students', err);
        }
    };

    const fetchCourses = async () => {
        try {
            const res = await axios.get(`${API_BASE}/courses`);
            courses.value = res.data;
        } catch (err) {
            console.error('Error fetching courses', err);
        }
    };

    const addStudent = async (studentData) => {
        const res = await axios.post(`${API_BASE}/add-student`, studentData);
        await fetchStudents();
        return res.data;
    };

    const searchStudent = async (name) => {
        try {
            const res = await axios.post(`${API_BASE}/find-student`, { name });
            searchResult.value = res.data;
            return res.data;
        } catch (err) {
            searchResult.value = null;
            throw err;
        }
    };

    const deleteStudentByName = async (name) => {
        const res = await axios.post(`${API_BASE}/delete-student`, { name });
        searchResult.value = null;
        await fetchStudents();
        return res.data;
    };

    const addCourse = async (courseData) => {
        const res = await axios.post(`${API_BASE}/add-course`, courseData);
        await fetchCourses();
        return res.data;
    };

    const deleteCourse = async (courseId) => {
        const res = await axios.post(`${API_BASE}/delete-course`, { courseId });
        await fetchCourses();
        return res.data;
    };

    const enrollStudent = async (enrollmentData) => {
        const res = await axios.post(`${API_BASE}/enroll`, enrollmentData);
        return res.data;
    };

    const fetchRoster = async (courseId) => {
        if (!courseId) return;
        const res = await axios.post(`${API_BASE}/course-roster`, { courseId });
        roster.value = res.data;
    };

    return {
        students,
        courses,
        searchResult,
        roster,
        fetchStudents,
        fetchCourses,
        addStudent,
        searchStudent,
        deleteStudentByName,
        addCourse,
        deleteCourse,
        enrollStudent,
        fetchRoster
    };
});
