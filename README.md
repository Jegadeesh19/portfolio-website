# Jegadeesh M — Full-Stack Personal Portfolio & Admin Dashboard

A modern, responsive, dark-themed personal portfolio website with JWT-secured authentication and a full-featured MongoDB-backed Admin CMS Dashboard.

## Technology Stack

- **Frontend:** React.js (Vite), JavaScript, Tailwind CSS, Framer Motion, Lucide React, Axios, React Router
- **Backend:** Node.js, Express.js, Mongoose ODM, JWT (`jsonwebtoken`), `bcryptjs`, `multer`, `helmet`, `express-validator`, `express-rate-limit`, `pdfkit`
- **Database:** MongoDB

---

## Project Structure

```
portfolio/
├── .env.example
├── README.md
├── frontend/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── src/
│       ├── assets/
│       ├── components/
│       │   └── admin/
│       ├── hooks/
│       ├── pages/
│       ├── sections/
│       ├── services/
│       └── styles/
└── backend/
    ├── .env.example
    ├── package.json
    ├── server.js
    ├── config/
    ├── controllers/
    ├── middleware/
    ├── models/
    ├── routes/
    ├── tests/
    └── utils/
```

---

## Prerequisites

- **Node.js** v20+ and **npm**
- **MongoDB** (Local Community Server or MongoDB Atlas URI)

---

## Installation & Setup

### 1. Configure Environment Variables

Copy `.env.example` into `backend/.env` and `frontend/.env` (and replace `JWT_SECRET` with a strong random secret):

**`backend/.env`**
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://127.0.0.1:27017/jegadeesh_portfolio
JWT_SECRET=replace_with_a_strong_random_jwt_secret_key
JWT_EXPIRES_IN=1d
JWT_REMEMBER_EXPIRES_IN=30d
CLIENT_URL=http://localhost:5173
ADMIN_INVITE_CODE=
```

**`frontend/.env`**
```env
VITE_API_URL=http://localhost:5000/api
```

### 2. Install Dependencies

```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 3. Start MongoDB & Run the Application

Make sure MongoDB is running locally (e.g., `mongod`) or `MONGODB_URI` points to your MongoDB cluster.

Start the **Backend API** (runs on `http://localhost:5000`):
```bash
cd backend
npm run dev
```
> On first startup, the backend automatically seeds initial portfolio content (Profile, Projects, Technical Skills, Certifications, Experience/Education Timeline, and a default Resume PDF) if the collections are empty.

Start the **Frontend Vite Dev Server** (runs on `http://localhost:5173`):
```bash
cd frontend
npm run dev
```

---

## Authentication & Initial Admin Setup

- The public portfolio at `/` is accessible to all visitors without logging in.
- The Admin Login portal is located at `/admin/login`.
- There are **no hardcoded admin credentials**. When no administrator exists yet, visit `/admin/register` to create the initial administrator account (the first registered user automatically receives the `admin` role).
- Subsequent registrations default to the standard `user` role unless `ADMIN_INVITE_CODE` is configured in `backend/.env` and supplied during registration.
- Forgot password / reset password uses cryptographic SHA-256 hashed tokens expiring after 15 minutes (dispatched via SMTP when configured, or logged in the backend console in local development).

---

## API Overview

| Endpoint | Access | Purpose |
| :--- | :--- | :--- |
| `GET /api/health` | Public | API health check |
| `GET /api/auth/status` | Public | Check if initial admin setup is needed |
| `POST /api/auth/register` | Public | Register account (first user becomes admin) |
| `POST /api/auth/login` | Public | Authenticate & receive JWT |
| `POST /api/auth/forgot-password` | Public | Generate 15-min password reset token |
| `POST /api/auth/reset-password` | Public | Reset password with token |
| `GET /api/auth/me` | Authenticated | Get current user profile |
| `POST /api/auth/logout` | Authenticated | Logout acknowledgement |
| `GET /api/profile` | Public | Fetch profile, About Me, contact & resume info |
| `GET /api/profile/resume/download` | Public | Download resume PDF |
| `PUT /api/profile` | Admin | Update profile, About Me & social links |
| `POST /api/profile/image` | Admin | Upload profile photo |
| `POST /api/profile/resume` | Admin | Upload new PDF resume |
| `GET /api/projects` | Public | List portfolio projects |
| `POST / PUT / DELETE /api/projects` | Admin | Create, update, delete projects |
| `GET /api/skills` | Public | List technical skills |
| `POST / PUT / DELETE /api/skills` | Admin | Create, update, delete skills & proficiency |
| `GET /api/certifications` | Public | List certifications |
| `POST / PUT / DELETE /api/certifications` | Admin | Create, update, delete certifications |
| `GET /api/timeline` | Public | List experience & education timeline |
| `POST / PUT / DELETE /api/timeline` | Admin | Create, update, delete timeline items |
| `POST /api/contact` | Public | Submit contact message |
| `GET / PATCH / DELETE /api/contact` | Admin | Manage contact submissions |
| `GET /api/dashboard/overview` | Admin | Dashboard stats & recent messages |

---

## Running Tests & Production Build

```bash
# Run backend API integration tests (requires running MongoDB)
cd backend
node --test tests/api.test.js

# Build frontend for production
cd ../frontend
npm run build
```
