# Study Plan Tracker — Frontend

React + Vite + Tailwind frontend for the 9-week study tracker.

## Features

- **Dashboard** — 9 weeks of study plan, fully editable (add/edit/delete tasks, groups, weeks)
- **Backend Learning** — Spring Boot topic checklist (28 concepts across 6 sections) + 8 API tests with notes
- **Pomodoro timer** — 25/5/15 min cycles with session dot tracker
- **Streak counter** — Daily activity tracking
- **Resources** — Add/remove custom YouTube and link cards
- **Browser notifications** — Daily 9 AM reminder + pomodoro alerts
- **Confetti celebration** — When a week hits 100%
- **Data backup** — Export everything as JSON
- **Dark theme** — Brutalist minimalist aesthetic

## Stack

- React 18 + Vite
- React Router for navigation
- Tailwind CSS for styling
- Lucide icons
- React Hot Toast for notifications
- Axios (ready for backend API)
- LocalStorage (until backend is connected)

## Setup

```bash
npm install
npm run dev
```

Visit http://localhost:5173

## Build for production

```bash
npm run build
```

Output goes to `dist/` — deploy this folder to Vercel.

## Connecting the backend (later)

When the Node.js + MongoDB backend is ready:

1. Set `VITE_API_URL` in `.env`:
   ```
   VITE_API_URL=https://your-backend.railway.app/api
   ```

2. In `src/context/DataContext.jsx`, flip:
   ```js
   const USE_API = true
   ```

3. The `src/api/client.js` already has all endpoints defined matching the planned backend schema.

## Deploy to Vercel

```bash
npm install -g vercel
vercel
```

Or push to GitHub and import to Vercel dashboard. The included `vercel.json` handles SPA routing.

## Project structure

```
src/
├── api/client.js          axios endpoints (ready for backend)
├── components/            Header, Nav, StatsGrid, Pomodoro, WeekCard, etc.
├── context/DataContext    Central state management
├── pages/                 Dashboard, BackendLearning, Settings
├── utils/seedData         Initial 9-week plan data
├── App.jsx
├── main.jsx
└── index.css
```
