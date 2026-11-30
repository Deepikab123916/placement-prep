# AI-Assisted Placement Preparation Platform

MERN starter covering **user auth** and the **progress dashboard**. See `PLAN.md` for the full roadmap.

## Prerequisites

- Node.js 18+
- MongoDB running locally, or a free MongoDB Atlas connection string

## Run it

Backend:

```bash
cd server
npm install
cp .env.example .env      # then edit JWT_SECRET and MONGO_URI
npm run dev               # http://localhost:5000
```

Frontend (second terminal):

```bash
cd client
npm install
npm run dev               # http://localhost:5173
```

Register an account, then use the "Log an attempt" form on the dashboard to add a few scores and watch the charts fill in.

## Quick API check

```bash
curl http://localhost:5000/api/health
```

## Next steps

1. Aptitude tests: `Question` model, `/api/tests` routes, quiz page that posts its result to `/api/progress`
2. Interview question generator
3. AI feedback endpoint (call the LLM API from the server only)
4. Resume evaluation
