Memoora is a cloud-based notes application designed to help users create, manage, and organize their notes securely. It is being developed using the MERN stack.

GitHub Repository: https://github.com/anshuch1306/Memoora

🚀 Features Implemented

User Registration: Create an account using name, username, email, and password.

Password Hashing: Secure password storage using bcryptjs.

User Login: Authenticate users using their email and password.

JWT Token Generation: Generate JSON Web Tokens after successful registration and login.

Input Validation: Validate incoming data using express-validator.

Duplicate Account Handling: Prevent duplicate usernames and email addresses.

🛠️ Tech Stack

Backend

Node.js

Express.js

MongoDB

Mongoose

bcryptjs

JSON Web Token (jsonwebtoken)

express-validator

dotenv

Frontend

React

Vite

The frontend is currently under development.

📁 Project Structure

Memoora/
├── backend/
│   ├── models/
│   ├── routes/
│   ├── db.js
│   ├── index.js
│   └── package.json
├── public/
├── src/
├── index.html
├── package.json
└── README.md

⚙️ Getting Started

Prerequisites

Node.js and npm

MongoDB Community Server

Git

1. Clone the repository

git clone https://github.com/anshuch1306/Memoora.git
cd Memoora

2. Install backend dependencies

cd backend
npm install

3. Configure environment variables

Create a .env file inside the backend directory:

MONGO_URI=mongodb://127.0.0.1:27017/memoora
JWT_SECRET=your_long_random_secret

Replace the example JWT secret with a strong, randomly generated secret. Never upload your .env file to GitHub.

Make sure your db.js uses process.env.MONGO_URI for the MongoDB connection.

4. Start the backend

From the backend directory, run:

npx nodemon index.js

The backend runs at http://localhost:3000.

5. Test the API

You can test the endpoints using Thunder Client.

Method

Endpoint

Purpose

POST

/api/auth/createuser

Register a new user

POST

/api/auth/login

Log in an existing user

Send the required fields in a JSON request body.

🗺️ Development Roadmap

Initialize the backend

Connect MongoDB using Mongoose

Create the user model

Implement user registration

Hash passwords using bcryptjs

Implement login and JWT generation

Add JWT verification middleware

Implement note creation and retrieval

Implement note updating and deletion

Ensure users can access only their own notes

Build the React frontend

Connect frontend and backend

Deploy the application

🔒 Security

Passwords are hashed before being stored.

JWT secrets are configured using environment variables.

.env and node_modules should be excluded from Git.

Protected routes and user-specific note authorization are planned.

📌 Project Status

In Development

The authentication APIs are implemented. Notes management and frontend development are upcoming milestones.

👨‍💻 Author

Developed by anshuch1306.
