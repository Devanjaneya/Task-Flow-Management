# TaskFlow Project Structure Guide

This document provides a detailed explanation of the **TaskFlow** project structure, including the purpose of each folder and file.

## Project Overview
**TaskFlow** is a full-stack **SaaS Kanban Platform** built with the **MERN stack** (MongoDB, Express, React, Node.js). It features a modern, glassmorphism UI, drag-and-drop task management, and secure authentication.

---

## 📂 Root Directory
The root serves as a **monorepo** to manage both the frontend and backend together.

- **`package.json`**: The root configuration. It defines scripts to run both client and server concurrently (`npm run dev`) and manages workspaces.
- **`README.md`**: Documentation for the project, including setup instructions and features.
- **`DEPLOYMENT.md`**: Guide for deploying the application.
- **`.gitignore`**: Specifies files to be ignored by Git (like `node_modules`, `.env`).

---

## 📂 Client (`/client`)
The **Frontend** application built with **React**, **Vite**, and **Tailwind CSS**.

- **`vite.config.js`**: Configuration for Vite (the build tool/dev server).
- **`tailwind.config.js`**: Configuration for Tailwind CSS (colors, fonts, custom styles).
- **`src/`**: The source code for the React app.
  - **`main.jsx`**: The entry point that mounts the React app to the DOM.
  - **`App.jsx`**: The main component that handles **Routing** (defining which page to show for which URL).
  - **`index.css`**: Global CSS file, mainly imports Tailwind directives.
  - **`context/`**:
    - `AuthContext.jsx`: Manages global state like the logged-in user.
  - **`pages/`**: Full-page components corresponding to routes.
    - **`Landing.jsx`**: The home page for visitors.
    - **`Login.jsx`**: User login screen.
    - **`Register.jsx`**: User sign-up screen.
    - **`Board.jsx`**: The main dashboard/Kanban board where users manage tasks.
  - **`components/`**: Reusable UI parts.
    - **`ProtectedRoute.jsx`**: A wrapper that redirects unauthenticated users away from private pages (like the Board).
    - **`Board/`**: Specific components for the Kanban board (e.g., Columns, TaskCards).
    - **`UI/`**: Generic building blocks (Buttons, Inputs, Modals).
  - **`utils/`**: Helper functions for the frontend.

---

## 📂 Server (`/server`)
The **Backend** API built with **Node.js**, **Express**, and **MongoDB**.

- **`index.js`**: The entry point. It starts the server, connects to the database, and configures middleware.
- **`seed.js`**: A script to populate the database with initial dummy data for testing.
- **`config/`**:
    - `db.js`: Handles the connection logic to the MongoDB database.
- **`models/`**: Defines the structure (Schema) of data in MongoDB.
  - **`User.js`**: Schema for user data (name, email, password hash).
  - **`Task.js`**: Schema for tasks (title, description, status, priority).
- **`routes/`**: Defines the API endpoints (URLs) the frontend can call.
  - **`authRoutes.js`**: Endpoints for `/api/auth` (login, register).
  - **`taskRoutes.js`**: Endpoints for `/api/tasks` (CRUD operations for tasks).
- **`controllers/`**: The actual logic for each route.
  - **`authController.js`**: Functions to handle registration and login (hashing passwords, generating tokens).
  - **`taskController.js`**: Functions to create, read, update, and delete tasks.
- **`middleware/`**: Functions that run before the controller logic.
  - **`auth.js`**: Verifies the JWT token to ensure the user is logged in.
  - **`error.js`**: Centralized error handling to send clean error responses.
- **`utils/`**: Helper functions.
  - `validation.js`: Logic to validate user input.

---

## 🚀 How it works together
1.  **User** interacts with the **Client** (React pages).
2.  **Client** sends HTTP requests (e.g., "Login", "Move Task") to the **Server** API.
3.  **Server** receives the request, validates the user via **Middleware**, processes logic in **Controllers**, and reads/writes data to **MongoDB** using **Models**.
4.  **Server** sends a response back to the **Client**, which updates the UI.
