# 🚀 Task Management System (Full Stack)

## 📌 Overview

A full-stack Task Management System built using **React (Frontend)** and **FastAPI (Backend)**.
The application allows users to manage tasks with authentication and complete CRUD operations.

---

## ✨ Features

* 🔐 User Authentication (Signup & Login using JWT)
* ➕ Create Tasks
* 📋 View Tasks
* ✏️ Edit Tasks
* ❌ Delete Tasks
* 🌐 REST API Integration
* ⚡ Real-time UI updates

---

## 🛠️ Tech Stack

### Frontend

* React.js
* Axios
* CSS

### Backend

* FastAPI
* SQLAlchemy
* SQLite
* JWT Authentication

---

## 📂 Project Structure

```
Task-Management-System/
│
├── backend/
│   ├── main.py
│   ├── models.py
│   ├── schemas.py
│   ├── crud.py
│   ├── auth.py
│   └── database.py
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── App.js
│   │   └── api.js
│
└── README.md
```

---

## ⚙️ Installation & Setup

### 🔹 Backend Setup

```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload
```

---

### 🔹 Frontend Setup

```bash
cd frontend
npm install
npm start
```

---

## 🌍 API Endpoints

| Method | Endpoint    | Description   |
| ------ | ----------- | ------------- |
| POST   | /signup     | Register user |
| POST   | /login      | Login user    |
| GET    | /tasks      | Get all tasks |
| POST   | /tasks      | Create task   |
| PUT    | /tasks/{id} | Update task   |
| DELETE | /tasks/{id} | Delete task   |

---

## 📸 Screenshots

(Add your screenshots here)

---

## 💡 Future Enhancements

* Task status (Completed / Pending)
* User-specific task filtering
* Deployment (AWS / Render)

---

## 👨‍💻 Author

**Gubbala P V Durga Malleswara Rao**

* GitHub: https://github.com/
* LinkedIn: https://linkedin.com/

---

## ⭐ If you like this project, give it a star!
