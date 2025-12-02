# 🚀 Deployment Guide for TaskFlow

This guide will help you deploy TaskFlow to production using **Render** (Backend) and **Vercel** (Frontend).

## Prerequisites
1.  **GitHub Account**: Push your code to a GitHub repository.
2.  **MongoDB Atlas**: You need a cloud database.
    *   Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
    *   Create a free cluster.
    *   Get your connection string (replace `<password>` with your actual password).

---

## Part 1: Deploy Backend (Render)

1.  **Sign up/Login** to [Render](https://render.com/).
2.  Click **New +** -> **Web Service**.
3.  Connect your GitHub repository.
4.  **Configure the Service**:
    *   **Name**: `taskflow-api` (or similar)
    *   **Root Directory**: `server`
    *   **Environment**: `Node`
    *   **Build Command**: `npm install`
    *   **Start Command**: `npm start`
5.  **Environment Variables** (Scroll down to "Advanced"):
    *   Add the following variables:
        *   `NODE_ENV`: `production`
        *   `MONGO_URI`: `your_mongodb_atlas_connection_string`
        *   `JWT_SECRET`: `your_secure_random_secret`
        *   `CLIENT_URL`: `https://your-frontend-url.vercel.app` (You will update this later after deploying frontend)
6.  Click **Create Web Service**.
7.  **Copy the URL**: Once deployed, copy the backend URL (e.g., `https://taskflow-api.onrender.com`).

---

## Part 2: Deploy Frontend (Vercel)

1.  **Sign up/Login** to [Vercel](https://vercel.com/).
2.  Click **Add New...** -> **Project**.
3.  Import your GitHub repository.
4.  **Configure the Project**:
    *   **Framework Preset**: Vite
    *   **Root Directory**: Click "Edit" and select `client`.
5.  **Environment Variables**:
    *   Add `VITE_API_URL`: `https://taskflow-api.onrender.com/api` (Paste your Render Backend URL here, **append `/api`**).
6.  Click **Deploy**.

---

## Part 3: Final Configuration

1.  Once Vercel finishes, you will get a Frontend URL (e.g., `https://taskflow-frontend.vercel.app`).
2.  Go back to **Render Dashboard** -> **Environment**.
3.  Update `CLIENT_URL` to your new Vercel Frontend URL.
4.  **Save Changes** on Render. Render will automatically redeploy.

## 🎉 Done!
Your TaskFlow app is now live!
