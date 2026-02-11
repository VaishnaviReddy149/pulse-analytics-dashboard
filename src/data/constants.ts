// ============================================
// PULSE ANALYTICS — Theme & Constants
// ============================================

export const COLORS = {
  primary: '#6366f1',
  secondary: '#8b5cf6',
  accent: '#06b6d4',
  success: '#10b981',
  warning: '#f59e0b',
  danger: '#ef4444',
  info: '#3b82f6',
  chart: [
    '#6366f1', '#06b6d4', '#10b981', '#f59e0b',
    '#ef4444', '#8b5cf6', '#ec4899', '#14b8a6',
  ],
};

export const METRIC_CONFIG = [
  { key: 'pageViews', label: 'Page Views', color: COLORS.primary },
  { key: 'uniqueVisitors', label: 'Visitors', color: COLORS.accent },
  { key: 'sessions', label: 'Sessions', color: COLORS.success },
  { key: 'conversions', label: 'Conversions', color: COLORS.warning },
  { key: 'revenue', label: 'Revenue', color: COLORS.info },
  { key: 'apiLatency', label: 'API Latency', color: COLORS.danger },
] as const;

export const TIME_RANGES = ['24h', '7d', '30d', '90d'] as const;

export const TEST_CREDENTIALS = [
  { email: 'demo@cube-analytics.com', password: 'CubeDemo2025!', name: 'Alex Rivera', role: 'Admin' },
  { email: 'viewer@cube-analytics.com', password: 'CubeView2025!', name: 'Sam Chen', role: 'Viewer' },
];
