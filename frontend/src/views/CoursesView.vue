<template>
  <div class="courses-container">
    <h2>Manage Courses</h2>
    <form @submit.prevent="onAddCourse">
      <label>Course ID:</label><br />
      <input type="text" v-model="form.courseId" required /><br />
      <label>Course Name:</label><br />
      <input type="text" v-model="form.courseName" required /><br /><br />
      <button type="submit">Add Course</button>
    </form>

    <h2 style="margin-top: 2rem;">Course List</h2>
    <table border="1" style="width: 100%; border-collapse: collapse; margin-top: 10px;">
      <thead>
        <tr>
          <th>Course ID</th>
          <th>Course Name</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="course in store.courses" :key="course._id">
          <td>{{ course.courseId }}</td>
          <td>{{ course.courseName }}</td>
          <td><button @click="onDeleteCourse(course.courseId)">Delete</button></td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useAppStore } from '../stores/useAppStore';

const store = useAppStore();
const form = ref({ courseId: '', courseName: '' });

onMounted(() => {
    store.fetchCourses();
});

const onAddCourse = async () => {
    try {
        await store.addCourse(form.value);
        alert('Course added successfully!');
        form.value = { courseId: '', courseName: '' };
    } catch (err) {
        alert(err.response?.data?.error || 'Error adding course');
    }
};

const onDeleteCourse = async (courseId) => {
    if (!confirm(`Delete course ${courseId}?`)) return;
    try {
        await store.deleteCourse(courseId);
        alert('Course deleted successfully.');
    } catch (err) {
        alert('Error deleting course');
    }
};
</script>
