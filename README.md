# NammaBus — Frontend (React + TypeScript)

## How to run locally (Step by Step)

### Step 1: Install Node.js
Download from: https://nodejs.org (choose LTS version)

### Step 2: Open terminal in this folder
```bash
cd guberan-frontend
```

### Step 3: Install all packages
```bash
npm install
```
(This reads package.json and downloads everything — takes 1-2 mins first time)

### Step 4: Start the development server
```bash
npm run dev
```
Open browser: http://localhost:3000

### Step 5: Build for production (when ready to launch)
```bash
npm run build
```
This creates a `dist/` folder — upload this to Netlify or Hostinger.

## Folder explanation
- `src/components/` — Reusable UI pieces (BusCard, Navbar, SearchBox)
- `src/pages/`      — Full pages (HomePage, SearchResultsPage)
- `src/types/`      — TypeScript type definitions (what data looks like)
- `src/services/`   — API calls to backend
- `src/store/`      — Global state (shared data between pages)
