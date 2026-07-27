# 📚 ShelfSpace

A full-stack library management application built with React, Node.js, Express, and MongoDB.

Users can build a personal book collection, manage their reading progress, rate completed books, and organize their library through a clean and responsive interface.

---

## ✨ Features

* 📚 Add, edit, and remove books
* 📖 Track reading status (Want to Read, Reading, Finished)
* ⭐ Rate completed books
* 🔍 View detailed information for each book
* 🚦 Dynamic routing with React Router
* 🔄 RESTful API built with Express
* 💾 Persistent data storage with MongoDB
* 📱 Responsive user interface

---

## 🛠️ Tech Stack

| Technology       | Purpose              |
| ---------------- | -------------------- |
| React (Vite)     | Frontend Framework   |
| Tailwind CSS     | Styling              |
| React Router DOM | Routing & Navigation |
| Node.js          | Runtime Environment  |
| Express.js       | Backend Framework    |
| MongoDB          | Database             |
| Mongoose         | ODM                  |

---

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:

* **Node.js**
* **MongoDB** (running locally on the default port)

### Installation

Clone the repository:

```bash
git clone https://github.com/ashish-jodha/shelf-space.git
```

Navigate to the project directory:

```bash
cd shelf-space
```

### Start the Backend

```bash
cd backend
npm install
node app.js
```

### Start the Frontend

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

---

## 📂 Project Structure

```text
shelf-space/
├── backend/
│   ├── models/         # Database schemas
│   ├── routes/         # API routes
│   └── app.js          # Express server
│
├── frontend/
│   ├── src/
│   │   ├── AddBook.jsx
│   │   ├── App.jsx
│   │   ├── BookDetails.jsx
│   │   ├── DeleteBook.jsx
│   │   ├── EditBook.jsx
│   │   ├── HomePage.jsx
│   │   ├── Navbar.jsx
│   │   └── main.jsx
│   └── vite.config.js
│
└── .gitignore
```

---

## 👨‍💻 Author

**Ashish Jodha**