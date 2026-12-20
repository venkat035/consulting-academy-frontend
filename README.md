# ApexForge Consulting & Academy - Frontend

React 18 + Vite 6 SPA for the ApexForge Consulting & Academy platform.

## Tech Stack
- React 18, Vite 6, Bootstrap 5.3
- Vitest + React Testing Library + jsdom
- Centralized API client (`src/api.js`) with JWT auth

## Directory Structure
```
consulting-academy-frontend/
├── package.json
├── vite.config.js
├── vitest.config.js
├── .env.example
├── index.html
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── api.js
│   ├── styles.css
│   └── App.test.jsx
└── dist/ (build output)
```

## Environment Variables
Copy `.env.example` to `.env`:
- `VITE_API_BASE_URL` — Backend API base URL (e.g., `https://your-backend.onrender.com`)
- `VITE_DEV_API_PROXY` — Dev proxy target (default `http://localhost:8080`)

## Running Locally
```bash
npm install
npm run dev      # Dev server at http://localhost:5173
npm run test     # Run Vitest tests
npm run build    # Production build
npm run preview  # Preview production build
```

## Deployment on Render
1. Connect your GitHub repository to Render as a Static Site
2. Set build command: `npm install && npm run build`
3. Set publish directory: `dist`
4. Add a redirect rule: `/* -> /index.html` (SPA rewrite)
5. Set `VITE_API_BASE_URL` to your backend URL

## API Path Parity
Every frontend API call in `src/api.js` maps 1:1 to a backend controller endpoint. See `consulting-academy-backend` for the backend implementation.
