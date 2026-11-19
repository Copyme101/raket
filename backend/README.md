# Raket backend

Express + MongoDB (Mongoose) API, with realtime chat over Socket.IO.

## Layout

```
backend/
  server.js              entry point: loads env, connects DB, starts HTTP+socket server
  src/
    app.js               express app: middleware + route mounting only
    config/db.js         mongoose connection
    models/               one schema per file (User, Job, WorkerPost, Conversation, Message, Activity, Review, Trending)
    routes/                thin route files: URL -> controller function, nothing else
    controllers/           one file per domain, holds the actual request logic
    services/matching.service.js   skill/schedule/proximity scoring + k-means clustering for feed ranking
    utils/geo.js           shared haversine distance helper
    sockets/chat.socket.js  socket.io event handlers (joinRoom / sendMessage)
    middleware/auth.js      JWT verification middleware
```

## Setup

```bash
cd backend
npm install
cp .env.example .env 
npm start
```

## API summary

- `POST /api/auth/signup`, `POST /api/auth/login`, `GET /api/auth/me`
- `GET /api/users/:id`, `GET /api/users/search?query=`, `PUT /api/users/coordinates|location|skills|availability`, `GET /api/users/:userId/activity`
- `POST /api/reviews`, `GET /api/reviews/user/:userId`
- `POST /api/trending`, `GET /api/trending`
- `POST /api/jobs`, `GET /api/jobs/suggested`, `GET /api/jobs/search?query=`, `GET /api/jobs`, `GET /api/jobs/:id`, `PUT /api/jobs/:id/status`
- `POST /api/workerposts`, `GET /api/workerposts/suggested`, `GET /api/workerposts/search?query=`, `GET /api/workerposts`
- `GET /api/workers/search?query=` — client searching for workers directly
- `GET /api/feed?page=` — merged, paginated jobs + worker posts
- `GET/POST /api/conversations`, `GET /api/conversations/:id`, `GET/POST /api/conversations/:id/messages`
