# AI-Assisted Placement Preparation Platform: Plan

Stack: MongoDB, Express, React (Vite), Node. REST API, JWT auth.

## Build order

| Phase | What | Outcome |
|-------|------|---------|
| 1 | Auth (register, login, protected routes) | Working login flow end to end |
| 2 | Progress tracking + dashboard | Activity logged, charts shown |
| 3 | Aptitude tests | Quiz engine, scoring, results saved to progress |
| 4 | Interview question generator | Role-based questions from a seeded bank |
| 5 | AI integration | Feedback and recommendations via an LLM API |
| 6 | Resume evaluation | Upload a resume, keyword/score feedback |
| 7 | Polish and deploy | Responsive UI, Render/Vercel/MongoDB Atlas |

This starter covers Phases 1 and 2.

## Folder structure

```
placement-prep/
  server/
    src/
      config/db.js
      models/User.js, Attempt.js
      middleware/auth.js, error.js
      routes/auth.js, progress.js
      app.js
    server.js
    .env.example
    package.json
  client/
    src/
      api.js
      AuthContext.jsx
      App.jsx, main.jsx, styles.css
      pages/Login.jsx, Register.jsx, Dashboard.jsx
      components/ProtectedRoute.jsx
    index.html, vite.config.js, package.json
```

## Database schema

**User**: name, email (unique), passwordHash, targetRole, createdAt

**Attempt** (one record per activity; powers the dashboard):
- user (ref User)
- type: `aptitude` | `interview` | `resume`
- topic (e.g. "Quantitative", "DSA")
- score, total
- createdAt

## API design

| Method | Route | Auth | Purpose |
|--------|-------|------|---------|
| POST | /api/auth/register | no | Create account, return JWT |
| POST | /api/auth/login | no | Verify credentials, return JWT |
| GET | /api/auth/me | yes | Current user |
| POST | /api/progress | yes | Log an attempt |
| GET | /api/progress | yes | List user's attempts |
| GET | /api/progress/summary | yes | Aggregates for dashboard (by type, by day, average) |

Later phases add: `/api/tests`, `/api/questions/generate`, `/api/resume/evaluate`, `/api/ai/feedback`.

## Phase 5 idea (AI)

Send the user's last N attempts (topic, score) to an LLM API from the backend (never from the browser, to protect the API key) and ask for weak areas plus a 7-day study plan. Cache the result per user so you don't call the API on every page load.

## Resume talking points

- Stateless JWT auth with bcrypt password hashing
- MongoDB aggregation pipeline for dashboard analytics
- Protected routes on both API and React router
- Server-side AI integration with the API key kept out of the client
