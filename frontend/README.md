# CIS 3339 Homework 1: Student Management System

A full-stack enterprise web application built with **Vue 3 (Composition API)**, **Vue Router**, **Pinia**, **Node.js/Express**, and **MongoDB**. This application manages students, courses, and course enrollments with full referential integrity and local database persistence.

---

## Required Software

Before setting up and running the project, ensure the following software is installed on your machine:

- **Node.js** (v18 or higher recommended) and **npm**
- **MongoDB Community Edition** (running locally on default port `27017`)
- A modern web browser (Chrome, Edge, Firefox, or Safari)

---

## Required Environment Variables

The application requires a `.env` file inside the `backend/` directory configured for a local MongoDB instance. A working `.env` file is already committed to the repository with the following configuration:

```env
MONGODB_URI=mongodb://127.0.0.1:27017/cis3339_homework1
PORT=3000
