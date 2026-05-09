# Study Tracker — Backend

Node.js + Express + MongoDB backend for the 9-week study tracker.

## Stack

- **Express 4** — HTTP server
- **Mongoose 8** — MongoDB ODM
- **Helmet + CORS + rate-limit** — security middleware
- **Morgan** — request logging

## Quick start (local)

### 1. Install
```bash
npm install
```

### 2. Set up MongoDB

**Option A — MongoDB Atlas (recommended, free):**
1. Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas), sign up, create a free M0 cluster
2. Database Access → Add new user (note the password)
3. Network Access → Add IP `0.0.0.0/0` (allow from anywhere — for development)
4. Connect → Drivers → copy the connection string (looks like `mongodb+srv://...`)

**Option B — Local MongoDB:**
```bash
MONGODB_URI=mongodb://localhost:27017/studytracker
```

### 3. Configure
```bash
cp .env.example .env
```

Edit `.env` and paste your `MONGODB_URI`. Replace `<USERNAME>` and `<PASSWORD>` with your Atlas credentials.

### 4. Run
```bash
npm run dev    # auto-restarts on changes (uses nodemon)
npm start      # production mode
```

The server auto-seeds the DB with 9 weeks, 28 Spring Boot topics, 8 API tests, and the 2 default resources if the DB is empty.

To re-seed manually (and reset everything):
```bash
npm run seed -- --force
```

Server runs on **http://localhost:5000** by default.

## API endpoints

### Weeks
- `GET /api/weeks` — list all weeks with groups & tasks
- `POST /api/weeks` — create week `{ label, dates, startDate, endDate }`
- `PUT /api/weeks/:id` — update week meta
- `DELETE /api/weeks/:id` — delete week
- `POST /api/weeks/:id/groups` — add group `{ label }`
- `DELETE /api/weeks/:id/groups/:groupId` — delete group
- `POST /api/weeks/:id/groups/:groupId/tasks` — add task `{ text }`
- `PUT /api/weeks/:id/groups/:groupId/tasks/:taskId` — update task
- `PATCH /api/weeks/:id/groups/:groupId/tasks/:taskId/toggle` — toggle done
- `DELETE /api/weeks/:id/groups/:groupId/tasks/:taskId` — delete task

### Resources
- `GET /api/resources` — list resources
- `POST /api/resources` — add `{ title, subtitle, url, icon, color }`
- `DELETE /api/resources/:id` — remove

### Backend learning
- `GET /api/backend/topics` — Spring Boot topics
- `PATCH /api/backend/topics/:id/toggle` — toggle done
- `PATCH /api/backend/topics/:id/note` — save note `{ note }`
- `GET /api/backend/apis` — 8 API tests
- `PATCH /api/backend/apis/:id/toggle` — toggle done
- `PATCH /api/backend/apis/:id/note` — save note `{ note }`

### Stats
- `GET /api/stats` — streak, pomos today, totals
- `POST /api/stats/pomodoro` — increment pomo count (call when a focus session completes)

### Health
- `GET /health` — health check (use this for Railway)

## Deploy to Railway

### 1. Push to GitHub
```bash
git init
git add .
git commit -m "Initial backend"
git remote add origin https://github.com/YOUR_USERNAME/study-tracker-backend.git
git push -u origin main
```

### 2. Deploy
1. Go to [railway.app](https://railway.app) → New Project → Deploy from GitHub
2. Select the repo
3. Railway auto-detects Node.js and runs `npm start`
4. Add environment variables in Railway dashboard:
   - `MONGODB_URI` — your Atlas connection string
   - `CORS_ORIGINS` — your Vercel frontend URL (e.g. `https://study-plan.vercel.app`)
   - `NODE_ENV=production`
5. Generate a public domain (Railway → Settings → Networking → Generate Domain)
6. Copy the Railway URL (e.g. `https://study-tracker-backend-production.up.railway.app`)

### 3. Connect frontend
In your Vercel frontend project settings, add env var:
```
VITE_API_URL=https://study-tracker-backend-production.up.railway.app/api
```

Then in `src/context/DataContext.jsx`, change `USE_API` to `true` and re-deploy frontend.

## Project structure

```
src/
├── config/db.js              MongoDB connection
├── models/                   Mongoose schemas
│   ├── Week.js               weeks + embedded groups + tasks
│   ├── Resource.js           link cards
│   ├── BackendTopic.js       Spring Boot topics
│   ├── ApiTest.js            the 8 APIs
│   └── Stats.js              streak + pomos
├── controllers/              route handlers
├── routes/                   route definitions
├── middleware/errorHandler.js
├── utils/
│   ├── seedData.js           initial data
│   └── seed.js               manual seed script
└── server.js                 entry point with auto-seed
```

## Notes

- The DB auto-seeds on first run (when empty). No manual setup needed after deploying.
- Streak increments automatically when any task is toggled done (once per day).
- All `:id` route params should be MongoDB ObjectIds (24 char hex).
- Rate limit: 300 requests per 15 minutes per IP — bump in `server.js` if needed.
