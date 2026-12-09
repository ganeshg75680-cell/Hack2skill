# FindIt AI — Agentic Lost & Found Platform

FindIt AI is a production-oriented, AI-powered Lost & Found management platform built with React, Vite, Tailwind CSS, Node.js/Express, MongoDB (Mongoose + GridFS private storage), JWT authentication, Google Gemini Vision & structured AI APIs, Leaflet/OpenStreetMap, and a 6-agent orchestration architecture.

---

## Project Architecture

```text
Hack2skill/
├── package.json                  # Root orchestration scripts
├── .gitignore
├── README.md
├── backend/
│   ├── .env.example
│   ├── package.json
│   └── src/
│       ├── app.js                # Express middleware & route configuration
│       ├── server.js             # HTTP server entry point & MongoDB connection
│       ├── config/               # Environment & MongoDB/GridFS setup
│       ├── models/               # Mongoose schemas & indexes (11 collections)
│       ├── middleware/           # JWT auth, upload validation, error handling
│       ├── routes/               # REST API routes
│       ├── controllers/          # Request controllers
│       ├── services/             # Business & integration services
│       ├── agents/               # 6 specialized AI agents + orchestrator.js
│       └── utils/                # Logger & helpers
└── frontend/
    ├── .env.example
    ├── index.html
    ├── package.json
    ├── vite.config.js            # Vite config with /api proxy to backend
    ├── tailwind.config.js        # Navy, white, and blue SaaS design tokens
    └── src/
        ├── App.jsx
        ├── main.jsx
        ├── index.css
        ├── components/           # layout, common, maps, charts
        ├── context/              # AuthContext (JWT)
        ├── hooks/                # Custom hooks
        ├── pages/                # public, user, admin pages
        ├── services/             # Backend REST API wrapper
        └── utils/                # Client helpers
```

---

## Prerequisites

- **Node.js** `>= 20.x` (tested on `v24.15.0`)
- **npm** `>= 10.x`
- **MongoDB** (local `mongod` instance or MongoDB Atlas cluster)
- **Google Gemini API key** (required starting Phase 5)

---

## Setup Instructions (Phases 1 & 2)

### 1. Install Dependencies

Install dependencies in the root, backend, and frontend:

```bash
npm install
npm --prefix backend install
npm --prefix frontend install
```

### 2. Configure Environment Variables

Copy the example environment files:

```bash
# Windows PowerShell
Copy-Item backend\.env.example backend\.env
Copy-Item frontend\.env.example frontend\.env
```

Set your MongoDB connection string and JWT secret in `backend/.env`:
- `MONGODB_URI` (e.g. `mongodb://127.0.0.1:27017/findit_ai` or your MongoDB Atlas `mongodb+srv://...` URI)
- `JWT_SECRET` (strong 32+ character random string)

> **Security Note:** Never place `MONGODB_URI`, `JWT_SECRET`, `GEMINI_API_KEY`, or SMTP credentials in `frontend/.env`.

### 3. Run the Application (Development)

Run both backend (`http://localhost:5000`) and frontend (`http://localhost:5173`) concurrently from the root directory:

```bash
npm run dev
```

Or run them separately in two terminals:

```bash
npm run dev:backend
npm run dev:frontend
```

Verify MongoDB and GridFS connectivity via `GET http://localhost:5000/api/health?checkDb=true` or `GET http://localhost:5000/api/auth/status`.

### 4. Production Build Check

```bash
npm run build
```

---

## Development Roadmap

- [x] **Phase 1:** Project structure and setup
- [x] **Phase 2:** MongoDB database, Mongoose models, GridFS private storage, and JWT authentication
- [x] **Phase 3:** Frontend pages and components
- [ ] **Phase 4:** Backend APIs
- [ ] **Phase 5:** AI image intelligence
- [ ] **Phase 6:** Smart matching engine
- [ ] **Phase 7:** Multi-agent orchestration
- [ ] **Phase 8:** Ownership verification
- [ ] **Phase 9:** Notifications and recovery
- [ ] **Phase 10:** Testing and deployment
