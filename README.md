# My Planner

A full-stack task planner: Node.js, Express, PostgreSQL (API) and React (client).
Everything is on one page: a greeting, a clock, a summary of your day, a monthly calendar and a list of all your tasks.

## Live Demo

- **Client:** https://my-planner-phak.onrender.com
- **API:** https://my-planner-server-qb49.onrender.com

The app uses free hosting, so the first load can take up to a minute while the server wakes up.

## Features

- **Account**
  - Sign up, log in and log out;
  - Passwords are hashed with bcrypt;
  - Login token (JWT) in an httpOnly cookie;
  - Profile settings: change email or password, or delete the account with all tasks;
  - Rate limits: 5 failed logins in 15 minutes, 10 failed profile changes in 15 minutes, 20 sign ups per hour.

- **Tasks**
  - Create, edit and delete tasks with a title, due date, progress and priority;
  - Mark a task as completed with one click;
  - Overdue tasks are marked;
  - Search, filter (all, active, completed, overdue) and sort (by due date, priority or progress);
  - Users can only see and change their own tasks.

- **Dashboard**
  - Greeting by time of day and a new short quote every day;
  - Clock and a "My day" summary: due today, overdue and done;
  - Monthly calendar: days with tasks have a dot; pick a day to see its tasks or add a task for that day.

- **Forms and messages**
  - All forms are checked in the browser first, with the same messages as the server;
  - Server messages, loading states and a notice when the server or the internet is not available;
  - Works on desktop and mobile.

## Tech Stack

- **Backend:** Node.js, Express 5, PostgreSQL, JWT, bcrypt, express-validator, express-rate-limit, Helmet, CORS;
- **Frontend:** React, Framer Motion, lucide-react;
- **Tests:** Jest, Supertest, React Testing Library;
- **Hosting:** Render (API + static site), Neon PostgreSQL.

## Project Structure

```
my-planner/
├─ client/              # React app
│  └─ src/
│     ├─ pages/         # AuthPage, DashboardPage
│     ├─ components/    # calendar, clock, task list, profile
│     │  └─ ui/         # reusable parts: Button, FormInput, Modal, Alert...
│     ├─ hooks/         # useTasks, useForm, useNow, useClickOutside
│     ├─ utils/         # dates, form checks, quotes, priorities
│     ├─ api.js         # all requests to the server
│     └─ App.js         # login state and main layout
└─ server/              # Express API
   ├─ controllers/      # request handlers
   ├─ db/               # schema.sql
   ├─ middleware/       # login check, validation, errors
   ├─ queries/          # SQL queries
   ├─ routes/           # Express routers and rate limits
   ├─ scripts/          # init-db
   ├─ tests/            # API tests
   ├─ validators/       # express-validator rules
   ├─ config.js         # settings from .env
   ├─ db.js             # database connection
   └─ server.js         # Express app
```

## Database

Two tables:

- **users:** `id`, `email` (unique), `hashed_password`, `created_at`;
- **todos:** `id`, `user_id` (deleted together with the user), `title`, `progress`, `priority`, `completed`, `due_date`, `created_at`.

## Installation

```bash
git clone https://github.com/YaninaHolubenko/my-planner.git
cd my-planner

cd server
npm install

cd ../client
npm install
```

## .env for the server

```bash
PORT=8000
JWT_SECRET=any_long_random_text
CLIENT_ORIGIN=http://localhost:3000
DATABASE_URL=postgresql://postgres:your_password@localhost:5432/my_planner
```

## .env for the client

```bash
REACT_APP_SERVERURL=http://localhost:8000
```

## Run Locally

```bash
# Create the tables (once)
cd server
npm run db:init

# API
npm run dev

# Client (in a second terminal)
cd client
npm start
```

- API: http://localhost:8000
- Client: http://localhost:3000

## Tests

```bash
# Server tests (they use a fake database, no PostgreSQL needed)
cd server
npm test

# Client tests
cd ../client
npm test
```

## API Endpoints

**Auth**

- `POST /auth/signup`, `POST /auth/login`, `POST /auth/logout`;
- `GET /auth/me`.

**Tasks** _(login needed)_

- `GET /todos`, `POST /todos`;
- `PATCH /todos/:id`, `DELETE /todos/:id`.

**Profile** _(login needed)_

- `PATCH /users/me`: change email or password;
- `DELETE /users/me`: delete the account and all tasks.

**Server**

- `GET /health`: check that the server is running.
