# TEST-FRONTEND

React + Vite frontend for the Todo app. Talks to the
[TEST-BACKEND](https://github.com/IshaJJF/TEST-BACKEND) API.

## Setup

```bash
npm install
npm run dev        # http://localhost:5173
```

During development the Vite dev server proxies `/api/*` to
`http://localhost:3000/*` (see `vite.config.js`), so the backend should be
running locally on port 3000.

## Build

```bash
npm run build      # outputs to dist/
npm run preview    # preview the production build
```

## Pointing at a deployed backend

The API URL is read from the `VITE_API_URL` environment variable.

1. Copy `.env.example` to `.env` (or `.env.production`).
2. Set the full backend URL, no trailing slash:

   ```
   VITE_API_URL=https://your-backend.onrender.com
   ```

3. Rebuild: `npm run build` (Vite bakes the value in at build time).

If you deploy the frontend to a host like Vercel/Netlify, set `VITE_API_URL`
in that host's **Environment Variables** settings instead of committing `.env`.

In dev (no env var set), the Vite proxy in `vite.config.js` forwards `/api/*`
to `http://localhost:3000/*`.

## Features

- Add tasks
- Toggle complete / incomplete
- Edit task title (double-click or Edit button — Enter saves, Esc cancels)
- Delete tasks
