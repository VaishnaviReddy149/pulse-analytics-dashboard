# Pulse Analytics — Real-Time Dashboard

A production-grade **real-time analytics dashboard** built with **React 18**, **TypeScript**, **Recharts**, and a **Node.js/GraphQL backend**. Monitors web application traffic, user behavior, and performance metrics with live-updating data streams.

![React](https://img.shields.io/badge/React-18-61dafb) ![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6) ![Node.js](https://img.shields.io/badge/Node.js-20-339933) ![Vite](https://img.shields.io/badge/Vite-5-646cff)

## Live Demo

🔗 **[LIVE_URL_HERE]**

### Test Credentials

| Role   | Email                        | Password        |
|--------|------------------------------|-----------------|
| Admin  | demo@cube-analytics.com      | CubeDemo2025!   |
| Viewer | viewer@cube-analytics.com    | CubeView2025!   |

## Features

- **Real-time data streaming** — Live charts, KPI cards, and event feeds with 3s refresh
- **6 switchable metrics** — Page Views, Visitors, Sessions, Conversions, Revenue, API Latency
- **Interactive area chart** — Time-series visualization with gradient fills and custom tooltips
- **Traffic source breakdown** — Donut chart with channel distribution
- **Geographic analytics** — Country-level breakdown with animated bars
- **Live event feed** — Color-coded stream (pageviews, conversions, signups, API calls)
- **Authentication** — Login system with role-based access (Admin/Viewer)
- **Live/Pause toggle** — Control real-time updates
- **Time range selector** — 24h, 7d, 30d, 90d views
- **Active user counter** — Live connected user count
- **Node.js backend** — REST + GraphQL API endpoints

## Tech Stack

| Layer     | Technology                                  |
|-----------|---------------------------------------------|
| Frontend  | React 18, TypeScript 5, Vite 5              |
| Charts    | Recharts (D3-based)                         |
| Icons     | Lucide React                                |
| Backend   | Node.js, Express-style HTTP, GraphQL        |
| Deploy    | Vercel (frontend), Railway/Render (backend) |

## Project Structure

```
pulse-analytics/
├── index.html              # HTML entry point
├── package.json            # Dependencies & scripts
├── vite.config.ts          # Vite build configuration
├── tsconfig.json           # TypeScript configuration
├── vercel.json             # Vercel deploy config
├── server/
│   └── index.js            # Node.js backend (REST + GraphQL)
├── public/
│   └── favicon.svg         # App icon
└── src/
    ├── main.tsx            # React entry point
    ├── App.tsx             # Root component (auth routing)
    ├── components/
    │   ├── LoginPage.tsx   # Authentication UI
    │   ├── Dashboard.tsx   # Main analytics dashboard
    │   └── UIComponents.tsx# Reusable components (MetricCard, ChartCard, etc.)
    ├── data/
    │   ├── constants.ts    # Theme colors, config, credentials
    │   └── generators.ts   # Data generation layer (API-ready)
    └── styles/
        └── globals.css     # Global styles & animations
```

## Quick Start

### 1. Clone & Install
```bash
git clone https://github.com/YOUR_USERNAME/pulse-analytics-dashboard.git
cd pulse-analytics-dashboard
npm install
```

### 2. Run Development Server
```bash
npm run dev
```
Open http://localhost:5173

### 3. Run Backend (optional)
```bash
npm run server
```
Backend runs at http://localhost:4000

### 4. Build for Production
```bash
npm run build
```

## Deploy

### Frontend → Vercel (Free)
1. Push to GitHub
2. Go to [vercel.com](https://vercel.com) → Import repo
3. Vercel auto-detects Vite → Click Deploy
4. Get your live URL in ~60 seconds

### Backend → Railway or Render (Free)
1. Create new project on [railway.app](https://railway.app)
2. Connect GitHub repo
3. Set start command: `node server/index.js`
4. Deploy

## API Endpoints

### REST
| Method | Endpoint                    | Description              |
|--------|-----------------------------|--------------------------|
| POST   | `/api/auth/login`           | Authenticate user        |
| GET    | `/api/analytics/timeseries` | 24h time-series data     |
| GET    | `/api/analytics/sources`    | Traffic source breakdown |
| GET    | `/api/analytics/geo`        | Geographic distribution  |
| GET    | `/api/analytics/realtime`   | Active users & events/s  |
| GET    | `/api/health`               | Server health check      |

### GraphQL
```graphql
POST /graphql
{
  "query": "{ timeSeries(hours: 24) { time pageViews uniqueVisitors } }"
}
```

## What I Personally Built

I **designed and built the entire application from scratch**, including:

1. **Complete UI/UX** — Dark-theme dashboard with glassmorphism, gradient fills, and micro-animations
2. **Component architecture** — Reusable MetricCard, ChartCard, EventBadge, CustomTooltip components
3. **Authentication flow** — Login page with credential validation and role-based routing
4. **Real-time data engine** — Streaming data simulation designed as drop-in replacement for GraphQL subscriptions
5. **6 chart visualizations** — Area charts, donut charts with metric switching and custom tooltips
6. **Live event feed** — Animated activity stream with color-coded event types
7. **Node.js backend** — REST API + GraphQL endpoint with data generation
8. **Performance optimization** — Efficient re-renders, cleanup on unmount, responsive grid layout

## License

MIT
