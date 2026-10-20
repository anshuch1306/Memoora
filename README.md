# Memoora 🌸

**Your personal space for notes and ideas.**

Memoora is a full-stack MERN notes application that lets users create an account, securely log in, and manage their personal notes. It combines essential note-taking functionality with a soft, pastel-inspired interface.

## ✨ Features

- **User Authentication** — Register and log in using email and password.
- **JWT Authentication** — Protect user-specific routes and API requests.
- **Create Notes** — Add notes with a title, description, and tag.
- **View Notes** — Fetch notes belonging to the logged-in user.
- **Edit Notes** — Update existing notes.
- **Delete Notes** — Remove notes you no longer need.
- **MongoDB Storage** — Store user accounts and notes in a database.
- **Password Visibility** — Show or hide passwords on the login and signup pages.
- **Pastel UI** — A clean interface with soft colors and a scrapbook-inspired direction.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React | Frontend user interface |
| Vite | Frontend development server and build tool |
| Bootstrap & CSS | Styling and responsive layout |
| Node.js | JavaScript runtime |
| Express.js | Backend API |
| MongoDB | Database |
| Mongoose | MongoDB object modeling |
| JSON Web Tokens (JWT) | Authentication |
| Axios | HTTP requests |

## 📁 Project Structure

```text
Memoora/
├── backend/
│   ├── middleware/
│   │   └── fetchuser.js
│   ├── routes/
│   │   ├── auth.js
│   │   └── notes.js
│   ├── index.js
│   └── package.json
├── src/
│   ├── components/
│   ├── contextapi/
│   ├── pages/
│   ├── App.jsx
│   ├── App.css
│   └── index.css
├── index.html
├── package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites

Make sure you have installed:

- [Node.js](https://nodejs.org/)
- [MongoDB Community Server](https://www.mongodb.com/try/download/community) or a MongoDB Atlas database
- [Git](https://git-scm.com/)

### 1. Clone the repository

```bash
git clone https://github.com/anshuch1306/Memoora.git
cd Memoora
```

### 2. Set up the backend

```bash
cd backend
npm install
```

Configure your backend environment variables in a `.env` file. Use the variable names expected by your backend code for your MongoDB connection string and JWT secret.

Example:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Keep `.env` private and never commit real credentials to GitHub.

Start the backend using the script configured in `backend/package.json`. If you use Nodemon directly, run:

```bash
npx nodemon index.js
```

The backend runs on `http://localhost:3000` if configured with that port.

### 3. Set up the frontend

Open a second terminal:

```bash
cd C:\Practice\Memoora
npm install
npm run dev
```

Open the local URL displayed by Vite, usually `http://localhost:5173`.

## 🔌 API Endpoints

Base URL: `http://localhost:3000/api`

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/createuser` | Register a new user |
| POST | `/auth/login` | Log in an existing user |

### Notes

Protected endpoints require the JWT in the `auth-token` request header.

| Method | Endpoint | Description |
|---|---|---|
| GET | `/notes/fetchnotes` | Fetch the logged-in user's notes |
| POST | `/notes/addnote` | Create a note |
| PUT | `/notes/updatenote/:id` | Update a note |
| DELETE | `/notes/deletenote/:id` | Delete a note |

## 🔐 Security

- Authentication using JSON Web Tokens.
- Protected note operations.
- User-specific note retrieval.
- Ownership checks for note updates and deletions.
- Environment variables for sensitive configuration.

## 🗺️ Future Improvements

- Search, filtering, and sorting for notes.
- Pinning and organizing notes with tags.
- Calendar and daily planner.
- Rich-text editing and scrapbook-style moodboards.
- Custom themes, stickers, and paper styles.
- AI-powered note summaries and title suggestions.
- Deployment for public access.

## 🎯 Project Goal

Memoora aims to grow into a personal productivity workspace where users can organize notes, tasks, plans, and ideas in one place.

## 👩‍💻 Author

**Anshu**

GitHub: [@anshuch1306](https://github.com/anshuch1306)

---

*Built with React, Node.js, Express, and MongoDB.*