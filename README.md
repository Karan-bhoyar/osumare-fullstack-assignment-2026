# Osumare Full Stack Developer Assignment – 2026

## Project Overview

This project contains the Backend API and Frontend landing page developed for the Osumare Full Stack Developer Assignment.

### Technologies Used

**Backend**
- Node.js
- Express.js
- JavaScript
- JSON Web Token (JWT)
- bcryptjs
- In-memory data storage

**Frontend**
- HTML5
- CSS3
- JavaScript
- Responsive Web Design

---

## Project Structure

```text
osumare-fullstack-assignment-2026/
│
├── backend/
│   ├── src/
│   │   ├── server.js
│   │   ├── auth.js
│   │   ├── tasks.js
│   │   ├── store.js
│   │   └── middleware.js
│   ├── docs.html
│   ├── package.json
│   └── README.md
│
├── frontend/
│   ├── index.html
│   ├── styles.css
│   ├── script.js
│   └── README.md
│
├── .gitignore
├── README.md
└── APPROACH.md
```

---

## Backend Installation and Setup

### Prerequisites

- Node.js (LTS version)
- npm
- Visual Studio Code

### Step 1: Open the Backend Folder

Open the project in VS Code and open the terminal.

```bash
cd backend
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Configure Environment Variables

Create a `.env` file inside the backend folder.

Configure the following variables:

```env
PORT=5000
JWT_SECRET=replace-with-a-long-random-secret
```

Do not upload your `.env` file or secret to GitHub.

### Step 4: Start the Backend Server

```bash
npm start
```

The server will run at:

http://localhost:5000

### Step 5: API Documentation

Open the following URL in your browser:

http://localhost:5000/docs

---

## Backend API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /tasks | Get all tasks |
| GET | /tasks/:id | Get task by ID |
| POST | /tasks | Create a task |
| PUT | /tasks/:id | Update a task |
| DELETE | /tasks/:id | Delete a task |
| POST | /auth/login | User login |

### Demo Login Credentials

```json
{
  "email": "admin@osumare.com",
  "password": "Osumare@123"
}
```

Use the returned JWT token as a Bearer token for protected task operations.

### Additional Features

- Input validation
- Authentication using JWT
- Authorization middleware
- Pagination
- Sorting
- Filtering
- Error handling
- API documentation

**Note:** Task data is stored in memory and resets when the server restarts.

---

## Frontend Installation and Setup

### Step 1: Open the Frontend Folder

Open a new VS Code terminal.

```bash
cd frontend
```

### Step 2: Run the Frontend

Option 1: Open `index.html` using the VS Code Live Server extension.

Option 2: Open `index.html` directly in your browser.

The frontend does not require npm installation.

---

## Frontend Features

- Responsive landing page
- Mobile-friendly navigation
- Services and information sections
- FAQ section
- Contact form with client-side validation
- Responsive CSS styling
- Semantic HTML structure

---

## Testing

Backend APIs can be tested using:
- Thunder Client
- Postman

Frontend can be tested using:
- Google Chrome
- Microsoft Edge
- Firefox

---

## GitHub Repository

https://github.com/Karan-bhoyar/osumare-fullstack-assignment-2026

---

## Developer

**Name:** Karan Bhoyar

**Assignment:** Osumare Full Stack Developer Assignment – 2026

---

Thank you for reviewing my submission.