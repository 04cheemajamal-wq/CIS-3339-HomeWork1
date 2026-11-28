<template>
  <div class="enrollments-container">
    <h2>Enroll Student in Course</h2>
    <form @submit.prevent="onEnroll">
      <label>Select Student:</label><br />
      <select v-model="selectedStudent" required style="width: 100%; padding: 6px; margin-bottom: 10px;">
        <option value="" disabled>Select a student</option>
        <option v-for="s in store.students" :value="s._id" :key="s._id">{{ s.name }} (ID: {{ s.id }})</option>
      </select><br />

      <label>Select Course:</label><br />
      <select v-model="selectedCourse" required style="width: 100%; padding: 6px; margin-bottom: 10px;">
        <option value="" disabled>Select a course</option>
        <option v-for="c in store.courses" :value="c._id" :key="c._id">{{ c.courseId }} - {{ c.courseName }}</option>
      </select><br />

      <button type="submit">Enroll</button>
    </form>

    <hr style="margin: 2rem 0;" />

    <h2>View Course Roster</h2>
    <select v-model="rosterCourse" @change="onFetchRoster" style="width: 100%; padding: 6px; margin-bottom: 10px;">
      <option value="" disabled>Select a course</option>
      <option v-for="c in store.courses" :value="c._id" :key="c._id">{{ c.courseId }} - {{ c.courseName }}</option>
    </select>

    <table border="1" style="width: 100%; border-collapse: collapse; margin-top: 10px;" v-if="store.roster.length">
      <thead>
        <tr>
          <th>Name</th>
          <th>ID</th>
          <th>Phone</th>
          <th>Zip</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="s in store.roster" :key="s._id">
          <td>{{ s.name }}</td>
          <td>{{ s.id }}</td>
          <td>{{ s.phone }}</td>
          <td>{{ s.zip }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useAppStore } from '../stores/useAppStore';

const store = useAppStore();
const selectedStudent = ref('');
const selectedCourse = ref('');
const rosterCourse = ref('');

onMounted(() => {
    store.fetchStudents();
    store.fetchCourses();
});

const onEnroll = async () => {
    try {
        await store.enrollStudent({
            studentId: selectedStudent.value,
            courseId: selectedCourse.value
        });
        alert('Student enrolled successfully!');
    } catch (err) {
        alert(err.response?.data?.error || 'Enrollment failed');
    }
};

const onFetchRoster = () => {
    store.fetchRoster(rosterCourse.value);
};
</script>
