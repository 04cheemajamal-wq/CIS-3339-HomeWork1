<template>
  <div id="app">
    <nav class="navbar">
      <h1>Student Management System</h1>
      <div class="nav-links">
        <router-link to="/">Students</router-link>
        <router-link to="/courses">Courses</router-link>
        <router-link to="/enrollments">Enrollments</router-link>
      </div>
    </nav>
    <main class="main-content">
      <router-view />
    </main>
  </div>
</template>

<style>
body {
  font-family: Arial, sans-serif;
  margin: 0;
  background-color: #f4f6f9;
}
.navbar {
  background-color: #2c3e50;
  color: white;
  padding: 1rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.navbar h1 {
  margin: 0;
  font-size: 1.4rem;
}
.nav-links a {
  color: white;
  text-decoration: none;
  margin-left: 1.5rem;
  font-weight: bold;
}
.nav-links a.router-link-exact-active {
  color: #42b983;
  border-bottom: 2px solid #42b983;
  padding-bottom: 2px;
}
.main-content {
  padding: 2rem;
  max-width: 900px;
  margin: 2rem auto;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}
</style>
