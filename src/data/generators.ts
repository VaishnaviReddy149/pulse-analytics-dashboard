// ============================================
// PULSE ANALYTICS — Data Generation Layer
// ============================================
// These functions simulate a real analytics API.
// Replace with actual GraphQL queries or REST calls in production:
//
//   const { data } = useQuery(GET_ANALYTICS, {
//     variables: { timeRange },
//     pollInterval: 3000,
//   });

export interface TimeSeriesPoint {
  time: string;
  pageViews: number;
  uniqueVisitors: number;
  sessions: number;
  conversions: number;
  revenue: number;
  apiLatency: number;
}

export interface TrafficSource {
  name: string;
  value: number;
  delta: number;
}

export interface GeoEntry {
  country: string;
  users: number;
  pct: number;
  flag: string;
}

export interface PageEntry {
  path: string;
  views: number;
  uniques: number;
  avgTime: string;
  bounce: string;
}

export interface LiveEvent {
  id: number;
  type: 'pageview' | 'conversion' | 'signup' | 'api_call' | 'error';
  page: string;
  location: string;
  device: string;
  timestamp: string;
}

// Generate 24h time-series data
export function generateTimeSeriesData(hours: number = 24): TimeSeriesPoint[] {
  const now = Date.now();
  return Array.from({ length: hours }, (_, i) => {
    const base = 1200 + Math.sin(i / 4) * 400;
    return {
      time: new Date(now - (hours - i) * 3600000).toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
      }),
      pageViews: Math.round(base + Math.random() * 300),
      uniqueVisitors: Math.round(base * 0.6 + Math.random() * 180),
      sessions: Math.round(base * 0.45 + Math.random() * 120),
      conversions: Math.round(base * 0.04 + Math.random() * 20),
      revenue: +(base * 0.12 + Math.random() * 50).toFixed(2),
      apiLatency: Math.round(45 + Math.sin(i / 2) * 20 + Math.random() * 15),
    };
  });
}

// Generate a single new data point (for live streaming)
export function generateNewDataPoint(): TimeSeriesPoint {
  const base = 1200 + Math.random() * 600;
  return {
    time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
    pageViews: Math.round(base),
    uniqueVisitors: Math.round(base * 0.6),
    sessions: Math.round(base * 0.45),
    conversions: Math.round(base * 0.04 + Math.random() * 20),
    revenue: +(base * 0.12 + Math.random() * 50).toFixed(2),
    apiLatency: Math.round(35 + Math.random() * 40),
  };
}

export function getTrafficSources(): TrafficSource[] {
  return [
    { name: 'Organic Search', value: 38, delta: 5.2 },
    { name: 'Direct', value: 24, delta: -1.8 },
    { name: 'Social Media', value: 18, delta: 12.4 },
    { name: 'Referral', value: 12, delta: 3.1 },
    { name: 'Email', value: 5, delta: -2.3 },
    { name: 'Paid Ads', value: 3, delta: 8.7 },
  ];
}

export function getGeoData(): GeoEntry[] {
  return [
    { country: 'United States', users: 34521, pct: 38.2, flag: '🇺🇸' },
    { country: 'United Kingdom', users: 12847, pct: 14.2, flag: '🇬🇧' },
    { country: 'Germany', users: 9823, pct: 10.9, flag: '🇩🇪' },
    { country: 'India', users: 8234, pct: 9.1, flag: '🇮🇳' },
    { country: 'Canada', users: 6521, pct: 7.2, flag: '🇨🇦' },
    { country: 'Japan', users: 4892, pct: 5.4, flag: '🇯🇵' },
  ];
}

export function getTopPages(): PageEntry[] {
  return [
    { path: '/dashboard', views: 12847, uniques: 8932, avgTime: '4:23', bounce: '22%' },
    { path: '/analytics/reports', views: 9234, uniques: 6128, avgTime: '6:12', bounce: '18%' },
    { path: '/api/docs', views: 7651, uniques: 5847, avgTime: '3:45', bounce: '31%' },
    { path: '/settings/team', views: 5423, uniques: 3921, avgTime: '2:56', bounce: '28%' },
    { path: '/integrations', views: 4218, uniques: 3102, avgTime: '5:08', bounce: '24%' },
    { path: '/pricing', views: 3892, uniques: 2847, avgTime: '1:42', bounce: '45%' },
  ];
}

const EVENT_TYPES: LiveEvent['type'][] = ['pageview', 'conversion', 'signup', 'api_call', 'pageview', 'pageview'];
const EVENT_PAGES = ['/dashboard', '/pricing', '/api/docs', '/v1/query', '/settings', '/reports'];
const EVENT_LOCATIONS = ['New York, US', 'London, UK', 'Berlin, DE', 'Tokyo, JP', 'São Paulo, BR', 'Mumbai, IN'];
const EVENT_DEVICES = ['Desktop', 'Mobile', 'Tablet', 'Server'];

export function generateLiveEvent(id: number): LiveEvent {
  return {
    id,
    type: EVENT_TYPES[Math.floor(Math.random() * EVENT_TYPES.length)],
    page: EVENT_PAGES[Math.floor(Math.random() * EVENT_PAGES.length)],
    location: EVENT_LOCATIONS[Math.floor(Math.random() * EVENT_LOCATIONS.length)],
    device: EVENT_DEVICES[Math.floor(Math.random() * EVENT_DEVICES.length)],
    timestamp: new Date().toLocaleTimeString(),
  };
}

export function generateInitialEvents(count: number = 8): LiveEvent[] {
  return Array.from({ length: count }, (_, i) => generateLiveEvent(i));
}
