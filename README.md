# 🎓 Student Management System

A full-stack web application built to manage student records efficiently. The application allows users to add student information and view student details through a React-based interface, with data stored in MongoDB Atlas.

## 🌐 Live Demo

- **Frontend:** https://student-management-system-delta-steel.vercel.app/
- **Backend API:** https://student-management-system-qvn3.onrender.com
- **GitHub Repository:** https://github.com/Narasimha-Naidu-Madireddy/Student-Management-System

## 🚀 Features

- 📝 **Add Student:** Add new student information through the application.
- 👨‍🎓 **View Students:** Retrieve and display student records.
- 🔄 **REST API Integration:** Connect the frontend with backend APIs.
- ☁️ **Cloud Database:** Store student records using MongoDB Atlas.
- 📱 **Responsive Interface:** Simple and user-friendly interface.
- 🌍 **Live Deployment:** Access the application online.

## 🛠️ Technologies Used

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Axios
- React Router

### Backend
- Node.js
- Express.js
- MongoDB Native Driver

### Database
- MongoDB Atlas

### Tools & Deployment
- Visual Studio Code
- Postman
- Git & GitHub
- Vercel
- Render

## 🏗️ Project Architecture

The application follows a client-server architecture.

```text
       User
        |
        v
 React.js Frontend
   (Vercel)
        |
        | Axios HTTP Requests
        v
 Node.js + Express.js
     Backend
     (Render)
        |
        | MongoDB Native Driver
        v
    MongoDB Atlas
        |
        v
  Student Records
```

## 📂 Project Structure

```text
Student-Management-System/
│
├── student-backend/
│   ├── src/
│   │   └── config/
│   │       └── db.js
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── student-frontend/
│   └── myapp/
│       ├── public/
│       ├── src/
│       ├── index.html
│       ├── package.json
│       └── vite.config.js
│
└── .gitignore
```

## ⚙️ Getting Started

Follow these steps to run the project locally.

### Prerequisites

- Node.js and npm
- MongoDB Atlas account
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Narasimha-Naidu-Madireddy/Student-Management-System.git
```

```bash
cd Student-Management-System
```

### 2. Backend Setup

Navigate to the backend folder:

```bash
cd student-backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file:

```env
PORT=3000
DB_URL=your_mongodb_atlas_connection_string
DB_NAME=studentinfo
```

Start the backend:

```bash
npm run dev
```

Backend runs locally at:

```text
http://localhost:3000
```

### 3. Frontend Setup

Open another terminal and navigate to:

```bash
cd student-frontend/myapp
```

Install dependencies:

```bash
npm install
```

Create a `.env` file:

```env
VITE_API_URL=http://localhost:3000
```

Start the frontend:

```bash
npm run dev
```

Frontend runs locally at:

```text
http://localhost:5173
```

## 🔗 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/allstudents` | Retrieve all student records |
| POST | `/addstudent` | Add a new student record |

### Example API URL

```text
https://student-management-system-qvn3.onrender.com/allstudents
```

## 🚀 Deployment

The application is deployed using the following services:

| Component | Platform |
|---|---|
| Frontend | Vercel |
| Backend | Render |
| Database | MongoDB Atlas |
| Source Code | GitHub |

## 🔐 Security

- Database credentials are stored in environment variables.
- `.env` files should not be committed to GitHub.
- Keep MongoDB connection strings private.
- Configure environment variables separately for local and production environments.

## 👨‍💻 Author

**Narasimha Naidu Madireddy**

- GitHub: https://github.com/Narasimha-Naidu-Madireddy

---

⭐ If you find this project useful, consider giving the repository a star!
