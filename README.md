# FitZone Gym & Class Booking System

**Exam:** ITUE301 · Set B · CSPIT, CHARUSAT
**Repository:** `itue301-exam-24cs108-B2`

A booking system where members reserve trainer-led classes, trainers see their
schedule, and admin manages the roster. Built with **React** (frontend),
**Express.js** (backend), and **MongoDB + Mongoose** (database).

## Folder Structure

```
itue301-exam-24cs108-B2/
├── backend/        # Express API + Mongoose models + middleware
│   ├── server.js
│   ├── seed.js     # inserts sample trainers
│   └── src/
│       ├── middleware/   (requestLogger, authGuard, errorHandler)
│       ├── models/       (Member, Trainer, ClassBooking)
│       └── routes/       (auth, trainers, bookings)
├── frontend/       # React app (Vite)
│   └── src/
│       ├── components/   (Navbar, TrainerCard, ProtectedRoute)
│       ├── context/      (AuthContext)
│       └── pages/        (Login, Classes, MyBookings, AdminPanel)
├── README.md
└── (backend/.env.example)
```

## Backend Run Instructions

```bash
cd backend
npm install
cp .env.example .env      # then edit MONGO_URI / PORT
npm run seed              # optional: insert sample trainers
npm start                 # starts server with `node server.js`
```

The backend listens on `PORT` (default 5000) and connects to MongoDB using
`MONGO_URI` from `.env`.

### REST Endpoints (all under `/api/v1/`)

| Method | Endpoint | Purpose | Auth |
|--------|----------|---------|------|
| POST   | `/auth/login` | Authenticate member, issue token | Public |
| GET    | `/trainers` | List all trainers | Public |
| POST   | `/bookings` | Create a booking | Protected |
| GET    | `/bookings/my` | Current member's bookings | Protected |
| PATCH  | `/bookings/:id/status` | Update booking status | Protected |

- Global `requestLogger` logs `[METHOD] [PATH] [STATUS] [RESPONSE-TIME ms]`.
- `authGuard` validates the Bearer token and attaches `req.member`.
- Global `errorHandler` returns structured JSON (400/401/500).

## Frontend Run Instructions

```bash
cd frontend
npm install
npm run dev              # Vite dev server on port 3000
```

Open http://localhost:3000. The Vite proxy forwards `/api` requests to the
backend on port 5000, so no CORS setup is needed.

### Pages / Routes

| Path | Page | Protection |
|------|------|------------|
| `/` | LoginPage | Public |
| `/classes` | ClassesPage | Protected |
| `/my-bookings` | MyBookingsPage | Protected |
| `/admin` | AdminPanel | Protected (lazy-loaded) |

- `AuthContext` holds `{ member, token, role }` with `login()` / `logout()`.
- `ProtectedRoute` redirects unauthenticated users to `/`.
- `TrainerCard` accepts `name`, `specialization`, `available` props.
- `ClassesPage` fetches trainers via `useEffect`, keeps `trainers` / `loading`
  / `error` state, and filters by specialization without a new request.

## MongoDB Setup

1. Install MongoDB locally or use a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster.
2. Put the connection string in `backend/.env` as `MONGO_URI`.
3. Start the backend — Mongoose connects automatically and creates the
   `Member`, `Trainer`, and `ClassBooking` collections on first write.

## Notes for Viva

- The login token is a **base64-encoded JSON** string (demo token) containing
  `{ id, email, role }`. `authGuard` decodes it with `Buffer` and attaches
  `req.member`. You must be able to explain every line of the code you submit.
