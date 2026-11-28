<template>
  <div class="students-container">
    <h2>Search for a Student</h2>
    <form @submit.prevent="onSearch">
      <label for="studentName">Student Name:</label>
      <input type="text" id="studentName" v-model="searchName" required />
      <button type="submit">Search</button>
    </form>

    <div v-if="store.searchResult">
      <h3>Result:</h3>
      <table border="1" style="width: 100%; border-collapse: collapse; margin-top: 10px;">
        <thead>
          <tr>
            <th>Name</th>
            <th>ID</th>
            <th>Phone</th>
            <th>Zip</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>{{ store.searchResult.name }}</td>
            <td>{{ store.searchResult.id }}</td>
            <td>{{ store.searchResult.phone }}</td>
            <td>{{ store.searchResult.zip }}</td>
            <td><button @click="deleteStudent(store.searchResult.name)">Delete</button></td>
          </tr>
        </tbody>
      </table>
    </div>

    <hr style="margin: 2rem 0;" />

    <h2>Add a Student</h2>
    <form @submit.prevent="onAddStudent">
      <label>Name:</label><br />
      <input type="text" v-model="form.name" required /><br />
      <label>ID:</label><br />
      <input type="text" v-model="form.id" required /><br />
      <label>Phone:</label><br />
      <input type="text" v-model="form.phone" required /><br />
      <label>Zip:</label><br />
      <input type="text" v-model="form.zip" required /><br /><br />
      <button type="submit">Add Student</button>
    </form>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useAppStore } from '../stores/useAppStore';

const store = useAppStore();
const searchName = ref('');
const form = ref({ name: '', id: '', phone: '', zip: '' });

const onSearch = async () => {
    try {
        await store.searchStudent(searchName.value);
    } catch (err) {
        alert(err.response?.data?.error || 'Student not found');
    }
};

const onAddStudent = async () => {
    try {
        await store.addStudent(form.value);
        alert('Student added successfully!');
        form.value = { name: '', id: '', phone: '', zip: '' };
    } catch (err) {
        alert(err.response?.data?.error || 'Error adding student');
    }
};

const deleteStudent = async (name) => {
    if (!confirm(`Delete student ${name}?`)) return;
    try {
        await store.deleteStudentByName(name);
        alert('Student deleted successfully.');
    } catch (err) {
        alert('Error deleting student');
    }
};
</script>
