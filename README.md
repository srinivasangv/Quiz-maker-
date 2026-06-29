# QuizCraft — Online Quiz Maker

A full-stack web application for creating and taking quizzes. Built with React, Node.js, Express, and MongoDB.

---

## Project Structure

```
quiz-maker/
├── backend/
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── quizController.js
│   │   └── userController.js
│   ├── middleware/
│   │   └── auth.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Quiz.js
│   │   └── Result.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── quizzes.js
│   │   └── user.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Footer.jsx
    │   │   ├── Loader.jsx
    │   │   ├── Navbar.jsx
    │   │   ├── ProgressBar.jsx
    │   │   ├── ProtectedRoute.jsx
    │   │   ├── QuestionCard.jsx
    │   │   ├── QuizCard.jsx
    │   │   └── Timer.jsx
    │   ├── context/
    │   │   └── AuthContext.jsx
    │   ├── pages/
    │   │   ├── CreateQuiz.jsx
    │   │   ├── Dashboard.jsx
    │   │   ├── EditQuiz.jsx
    │   │   ├── Home.jsx
    │   │   ├── Login.jsx
    │   │   ├── NotFound.jsx
    │   │   ├── QuizList.jsx
    │   │   ├── QuizResult.jsx
    │   │   ├── Register.jsx
    │   │   └── TakeQuiz.jsx
    │   ├── services/
    │   │   └── api.js
    │   ├── App.jsx
    │   ├── index.css
    │   └── main.jsx
    ├── index.html
    ├── package.json
    ├── tailwind.config.js
    ├── postcss.config.js
    └── vite.config.js
```

---

## Prerequisites

- Node.js v18+
- MongoDB (local) or MongoDB Atlas
- npm

---

## Setup & Installation

### 1. Backend

```bash
cd backend

# Install dependencies
npm install

# Copy and configure environment variables
cp .env.example .env
# Edit .env with your MongoDB URI and JWT secret

# Start dev server
npm run dev
```

Backend runs on: http://localhost:5000

### 2. Frontend

```bash
cd frontend

# Install dependencies
npm install

# Start dev server
npm run dev
```

Frontend runs on: http://localhost:5173

> The Vite dev proxy automatically forwards `/api/*` requests to the backend on port 5000, so no additional config is needed for local development.

---

## Environment Variables

### Backend `.env`

```
PORT=5000
MONGO_URI=mongodb://localhost:27017/quizmaker
JWT_SECRET=your_super_secret_jwt_key_change_in_production
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

### Frontend `.env` (optional — defaults to Vite proxy)

```
VITE_API_URL=http://localhost:5000/api
```

---

## API Endpoints

### Auth
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | /api/auth/register | No | Register new user |
| POST | /api/auth/login | No | Login |
| GET | /api/auth/profile | Yes | Get current user profile |

### Quizzes
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | /api/quizzes | No | List all quizzes (search, filter, paginate) |
| GET | /api/quizzes/:id | No | Get quiz by ID |
| POST | /api/quizzes/create | Yes | Create a quiz |
| PUT | /api/quizzes/:id | Yes | Update own quiz |
| DELETE | /api/quizzes/:id | Yes | Delete own quiz |
| POST | /api/quizzes/submit | Yes | Submit answers and get score |

### User
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | /api/user/dashboard | Yes | Get dashboard data |

---

## Features

- ✅ JWT Authentication (register, login, logout)
- ✅ Create quizzes with unlimited questions
- ✅ Multiple choice (A/B/C/D) with correct answer selection
- ✅ Browse & search quizzes by category and difficulty
- ✅ One-question-at-a-time quiz taking with timer
- ✅ Countdown timer with auto-submit
- ✅ Progress bar and question jump navigation
- ✅ Instant score with answer review
- ✅ User dashboard with created & attempted quizzes
- ✅ Edit and delete own quizzes
- ✅ Responsive mobile + desktop design
- ✅ Toast notifications
- ✅ Protected routes

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite, Tailwind CSS, React Router v6 |
| HTTP Client | Axios |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Auth | JWT, bcryptjs |
| Notifications | react-hot-toast |
