// ============================================
// PULSE ANALYTICS — Node.js Backend Server
// ============================================
// Express server with REST + GraphQL endpoints
// Run: node server/index.js

const http = require('http');
const path = require('path');
const fs = require('fs');

const PORT = process.env.PORT || 4000;

// ---- Test Users (for auth) ----
const USERS = [
  { email: 'demo@cube-analytics.com', password: 'CubeDemo2025!', name: 'Alex Rivera', role: 'Admin' },
  { email: 'viewer@cube-analytics.com', password: 'CubeView2025!', name: 'Sam Chen', role: 'Viewer' },
];

// ---- Data Generators ----
function generateTimeSeries(hours = 24) {
  const now = Date.now();
  return Array.from({ length: hours }, (_, i) => {
    const base = 1200 + Math.sin(i / 4) * 400;
    return {
      time: new Date(now - (hours - i) * 3600000).toISOString(),
      pageViews: Math.round(base + Math.random() * 300),
      uniqueVisitors: Math.round(base * 0.6 + Math.random() * 180),
      sessions: Math.round(base * 0.45 + Math.random() * 120),
      conversions: Math.round(base * 0.04 + Math.random() * 20),
      revenue: +(base * 0.12 + Math.random() * 50).toFixed(2),
      apiLatency: Math.round(45 + Math.sin(i / 2) * 20 + Math.random() * 15),
    };
  });
}

function getTrafficSources() {
  return [
    { name: 'Organic Search', value: 38, delta: 5.2 },
    { name: 'Direct', value: 24, delta: -1.8 },
    { name: 'Social Media', value: 18, delta: 12.4 },
    { name: 'Referral', value: 12, delta: 3.1 },
    { name: 'Email', value: 5, delta: -2.3 },
    { name: 'Paid Ads', value: 3, delta: 8.7 },
  ];
}

function getGeoData() {
  return [
    { country: 'United States', users: 34521, pct: 38.2 },
    { country: 'United Kingdom', users: 12847, pct: 14.2 },
    { country: 'Germany', users: 9823, pct: 10.9 },
    { country: 'India', users: 8234, pct: 9.1 },
    { country: 'Canada', users: 6521, pct: 7.2 },
    { country: 'Japan', users: 4892, pct: 5.4 },
  ];
}

// ---- Simple JSON Response Helper ----
function jsonResponse(res, statusCode, data) {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
  });
  res.end(JSON.stringify(data));
}

function readBody(req) {
  return new Promise((resolve) => {
    let body = '';
    req.on('data', (chunk) => (body += chunk));
    req.on('end', () => {
      try { resolve(JSON.parse(body)); }
      catch { resolve({}); }
    });
  });
}

// ---- GraphQL Handler ----
async function handleGraphQL(req, res) {
  const { query, variables } = await readBody(req);

  // Simple query resolver
  let result = {};

  if (query && query.includes('timeSeries')) {
    const hours = variables?.hours || 24;
    result.timeSeries = generateTimeSeries(hours);
  }
  if (query && query.includes('trafficSources')) {
    result.trafficSources = getTrafficSources();
  }
  if (query && query.includes('geoData')) {
    result.geoData = getGeoData();
  }
  if (query && query.includes('activeUsers')) {
    result.activeUsers = Math.round(700 + Math.random() * 300);
  }

  jsonResponse(res, 200, { data: result });
}

// ---- HTTP Server ----
const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`);

  // CORS preflight
  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    });
    return res.end();
  }

  // REST: Auth
  if (url.pathname === '/api/auth/login' && req.method === 'POST') {
    const body = await readBody(req);
    const user = USERS.find((u) => u.email === body.email && u.password === body.password);
    if (user) {
      return jsonResponse(res, 200, {
        success: true,
        user: { name: user.name, role: user.role, email: user.email },
        token: 'demo-jwt-token-' + Date.now(),
      });
    }
    return jsonResponse(res, 401, { success: false, message: 'Invalid credentials' });
  }

  // REST: Analytics data
  if (url.pathname === '/api/analytics/timeseries') {
    return jsonResponse(res, 200, { data: generateTimeSeries(24) });
  }

  if (url.pathname === '/api/analytics/sources') {
    return jsonResponse(res, 200, { data: getTrafficSources() });
  }

  if (url.pathname === '/api/analytics/geo') {
    return jsonResponse(res, 200, { data: getGeoData() });
  }

  if (url.pathname === '/api/analytics/realtime') {
    return jsonResponse(res, 200, {
      activeUsers: Math.round(700 + Math.random() * 300),
      eventsPerSecond: Math.round(50 + Math.random() * 100),
    });
  }

  // GraphQL endpoint
  if (url.pathname === '/graphql' && req.method === 'POST') {
    return handleGraphQL(req, res);
  }

  // Health check
  if (url.pathname === '/api/health') {
    return jsonResponse(res, 200, { status: 'ok', uptime: process.uptime() });
  }

  // Serve static files in production
  const distPath = path.join(__dirname, '..', 'dist');
  if (fs.existsSync(distPath)) {
    let filePath = path.join(distPath, url.pathname === '/' ? 'index.html' : url.pathname);
    if (!fs.existsSync(filePath)) filePath = path.join(distPath, 'index.html');

    const ext = path.extname(filePath);
    const mimeTypes = {
      '.html': 'text/html', '.js': 'application/javascript', '.css': 'text/css',
      '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png',
    };

    try {
      const content = fs.readFileSync(filePath);
      res.writeHead(200, { 'Content-Type': mimeTypes[ext] || 'application/octet-stream' });
      return res.end(content);
    } catch {
      // fall through to 404
    }
  }

  jsonResponse(res, 404, { error: 'Not found' });
});

server.listen(PORT, () => {
  console.log(`
  ╔═══════════════════════════════════════════╗
  ║   Pulse Analytics — Backend Server        ║
  ║                                           ║
  ║   REST API:    http://localhost:${PORT}/api   ║
  ║   GraphQL:     http://localhost:${PORT}/graphql║
  ║   Health:      http://localhost:${PORT}/api/health║
  ╚═══════════════════════════════════════════╝
  `);
});
