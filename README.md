# TaskFlow - SaaS Kanban Platform

TaskFlow is a production-ready Task Management SaaS that blends the functionality of Jira with premium aesthetics.

## 🚀 Features

- **Authentication**: Secure JWT-based auth with HttpOnly cookies.
- **Kanban Board**: Drag & Drop interface with optimistic UI updates.
- **Task Management**: Create, Edit, Delete tasks with priorities and deadlines.
- **Premium UI**: Glassmorphism design, animated gradients, and responsive layout.
- **Tech Stack**: React (Vite), Tailwind CSS, Node.js, Express, MongoDB.

## 🛠️ Setup Instructions

### Prerequisites
- Node.js (v14+)
- MongoDB (Local or Atlas URI)

### 1. Clone & Install Dependencies

```bash
# Install Root Dependencies (if any)
npm install

# Install Server Dependencies
cd server
npm install

# Install Client Dependencies
cd ../client
npm install
```

### 2. Environment Configuration

Create a `.env` file in the `server` directory:

```env
NODE_ENV=development
PORT=5000
MONGO_URI=mongodb://localhost:27017/taskflow
JWT_SECRET=your_super_secret_key
CLIENT_URL=http://localhost:5173
```

### 3. Seed Database (Optional)

Populate the database with sample data:

```bash
cd server
node seed.js
```

### 4. Run the Application

You need to run both the backend and frontend servers.

**Backend:**
```bash
cd server
npm run dev
```

**Frontend:**
```bash
cd client
npm run dev
```

The app will be available at `http://localhost:5173`.

## 📂 Project Structure

- `client/`: React Frontend
  - `src/components`: Reusable UI and Board components
  - `src/pages`: Application pages (Landing, Auth, Board)
  - `src/context`: State management (Auth)
- `server/`: Node.js Backend
  - `controllers/`: Request handlers
  - `models/`: Mongoose schemas
  - `routes/`: API routes
  - `middleware/`: Auth and Error handling

## 🧪 API Endpoints

- `POST /api/auth/register`: Register new user
- `POST /api/auth/login`: Login user
- `GET /api/tasks`: Get all tasks
- `POST /api/tasks`: Create task
- `PUT /api/tasks/:id`: Update task
- `DELETE /api/tasks/:id`: Delete task
