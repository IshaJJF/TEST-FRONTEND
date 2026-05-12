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

For production, either:

- update the proxy target in `vite.config.js` to your deployed backend, or
- change the `BASE` constant in `src/api.js` to the full backend URL.

## Features

- Add tasks
- Toggle complete / incomplete
- Edit task title (double-click or Edit button — Enter saves, Esc cancels)
- Delete tasks
