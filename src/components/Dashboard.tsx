import React, { useState, useEffect } from 'react';
import {
  AreaChart, Area, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';
import {
  Users, DollarSign, Eye, ShoppingCart, LogOut,
  Zap, Wifi, WifiOff,
} from 'lucide-react';
import { COLORS, METRIC_CONFIG, TIME_RANGES } from '../data/constants';
import {
  generateTimeSeriesData, generateNewDataPoint,
  getTrafficSources, getGeoData, getTopPages,
  generateInitialEvents, generateLiveEvent,
  TimeSeriesPoint, LiveEvent,
} from '../data/generators';
import { MetricCard, ChartCard, EventBadge, LiveDot, CustomTooltip } from './UIComponents';

interface DashboardProps {
  userName: string;
  userRole: string;
  onLogout: () => void;
}

export default function Dashboard({ userName, userRole, onLogout }: DashboardProps) {
  // Data state
  const [timeSeriesData, setTimeSeriesData] = useState<TimeSeriesPoint[]>(() => generateTimeSeriesData(24));
  const [events, setEvents] = useState<LiveEvent[]>(() => generateInitialEvents(8));
  const [activeUsers, setActiveUsers] = useState(847);

  // UI state
  const [isLive, setIsLive] = useState(true);
  const [selectedMetric, setSelectedMetric] = useState('pageViews');
  const [timeRange, setTimeRange] = useState('24h');

  // Static data
  const trafficSources = getTrafficSources();
  const geoData = getGeoData();
  const topPages = getTopPages();

  // Real-time data streaming simulation
  useEffect(() => {
    if (!isLive) return;

    const interval = setInterval(() => {
      // Update active users
      setActiveUsers((prev) => Math.max(500, prev + Math.floor(Math.random() * 21) - 10));

      // Append new data point
      setTimeSeriesData((prev) => [...prev.slice(1), generateNewDataPoint()]);

      // Add new live event
      setEvents((prev) => [generateLiveEvent(Date.now()), ...prev.slice(0, 7)]);
    }, 3000);

    return () => clearInterval(interval);
  }, [isLive]);

  const latestData = timeSeriesData[timeSeriesData.length - 1] || ({} as TimeSeriesPoint);
  const currentMetricColor = METRIC_CONFIG.find((m) => m.key === selectedMetric)?.color || COLORS.primary;

  return (
    <div style={{ minHeight: '100vh', background: '#0a0a1a', color: 'white' }}>
      {/* ====== TOP NAVIGATION ====== */}
      <nav style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: '10px 24px',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
        background: 'rgba(10,10,26,0.9)',
        backdropFilter: 'blur(20px)',
        position: 'sticky', top: 0, zIndex: 50,
        flexWrap: 'wrap', gap: 8,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
          {/* Logo */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{
              width: 30, height: 30, borderRadius: 8,
              background: 'linear-gradient(135deg, #6366f1, #06b6d4)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Zap size={14} color="white" />
            </div>
            <span style={{ fontSize: 16, fontWeight: 700, color: 'white' }}>Pulse</span>
          </div>

          {/* Time Range Selector */}
          <div style={{
            display: 'flex', gap: 2,
            background: 'rgba(255,255,255,0.04)', borderRadius: 8, padding: 2,
          }}>
            {TIME_RANGES.map((r) => (
              <button
                key={r}
                onClick={() => setTimeRange(r)}
                style={{
                  padding: '5px 12px',
                  background: timeRange === r ? 'rgba(99,102,241,0.2)' : 'transparent',
                  color: timeRange === r ? '#818cf8' : 'rgba(255,255,255,0.4)',
                  border: 'none', borderRadius: 6, fontSize: 12,
                  fontWeight: 500, cursor: 'pointer',
                }}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
          {/* Live Toggle */}
          <button
            onClick={() => setIsLive(!isLive)}
            style={{
              display: 'flex', alignItems: 'center', gap: 5,
              padding: '5px 10px',
              background: isLive ? 'rgba(16,185,129,0.1)' : 'rgba(255,255,255,0.04)',
              color: isLive ? COLORS.success : 'rgba(255,255,255,0.4)',
              border: `1px solid ${isLive ? 'rgba(16,185,129,0.2)' : 'rgba(255,255,255,0.08)'}`,
              borderRadius: 7, fontSize: 12, fontWeight: 500, cursor: 'pointer',
            }}
          >
            {isLive ? <Wifi size={12} /> : <WifiOff size={12} />}
            {isLive ? ' Live' : ' Paused'}
          </button>

          {/* Active Users */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: 5,
            padding: '5px 10px',
            background: 'rgba(255,255,255,0.04)',
            borderRadius: 8, border: '1px solid rgba(255,255,255,0.06)',
          }}>
            <Users size={13} color={COLORS.accent} />
            <span style={{ fontSize: 13, fontWeight: 600, color: COLORS.accent }}>
              {activeUsers.toLocaleString()}
            </span>
            <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.35)' }}>online</span>
          </div>

          {/* User Info & Logout */}
          <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)' }}>
            {userName} ({userRole})
          </span>
          <button
            onClick={onLogout}
            style={{
              display: 'flex', alignItems: 'center', gap: 4,
              padding: '5px 10px',
              background: 'rgba(239,68,68,0.08)',
              color: '#f87171',
              border: '1px solid rgba(239,68,68,0.15)',
              borderRadius: 7, fontSize: 12, cursor: 'pointer',
            }}
          >
            <LogOut size={12} /> Sign Out
          </button>
        </div>
      </nav>

      {/* ====== MAIN CONTENT ====== */}
      <div style={{ padding: 24, maxWidth: 1440, margin: '0 auto' }}>
        {/* Header */}
        <div style={{ marginBottom: 24 }}>
          <h1 style={{ fontSize: 24, fontWeight: 700, margin: '0 0 4px', letterSpacing: '-0.02em' }}>
            Analytics Overview
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 13, margin: 0, display: 'flex', alignItems: 'center', gap: 8 }}>
            Real-time insights · {new Date().toLocaleTimeString()} · <LiveDot />
          </p>
        </div>

        {/* ====== KPI CARDS ====== */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: 14, marginBottom: 24,
        }}>
          <MetricCard icon={Eye} label="Page Views" value={latestData.pageViews || 0} delta={12.5} color={COLORS.primary} />
          <MetricCard icon={Users} label="Unique Visitors" value={latestData.uniqueVisitors || 0} delta={8.3} color={COLORS.accent} />
          <MetricCard icon={ShoppingCart} label="Conversions" value={latestData.conversions || 0} delta={-2.1} color={COLORS.success} />
          <MetricCard icon={DollarSign} label="Revenue" value={latestData.revenue || '0'} delta={15.7} color={COLORS.warning} prefix="$" />
        </div>

        {/* ====== MAIN CHART + LIVE EVENTS ====== */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: 16, marginBottom: 24 }}>
          {/* Time Series Chart */}
          <ChartCard
            title="Traffic Over Time"
            subtitle={`${METRIC_CONFIG.find((m) => m.key === selectedMetric)?.label} · ${timeRange}`}
            extra={
              <div style={{ display: 'flex', gap: 3, flexWrap: 'wrap' }}>
                {METRIC_CONFIG.map((m) => (
                  <button
                    key={m.key}
                    onClick={() => setSelectedMetric(m.key)}
                    style={{
                      padding: '3px 9px',
                      background: selectedMetric === m.key ? `${m.color}20` : 'rgba(255,255,255,0.03)',
                      color: selectedMetric === m.key ? m.color : 'rgba(255,255,255,0.35)',
                      border: `1px solid ${selectedMetric === m.key ? `${m.color}35` : 'rgba(255,255,255,0.06)'}`,
                      borderRadius: 5, fontSize: 11, fontWeight: 500, cursor: 'pointer',
                    }}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            }
          >
            <ResponsiveContainer width="100%" height={290}>
              <AreaChart data={timeSeriesData}>
                <defs>
                  <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={currentMetricColor} stopOpacity={0.3} />
                    <stop offset="95%" stopColor={currentMetricColor} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis dataKey="time" stroke="rgba(255,255,255,0.15)" fontSize={10} tickLine={false} />
                <YAxis stroke="rgba(255,255,255,0.15)" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Area
                  type="monotone"
                  dataKey={selectedMetric}
                  stroke={currentMetricColor}
                  strokeWidth={2}
                  fill="url(#chartGradient)"
                  name={METRIC_CONFIG.find((m) => m.key === selectedMetric)?.label}
                />
              </AreaChart>
            </ResponsiveContainer>
          </ChartCard>

          {/* Live Events Feed */}
          <ChartCard title="Live Events" subtitle="Real-time activity stream" extra={<LiveDot />}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, maxHeight: 290, overflowY: 'auto' }}>
              {events.map((event) => (
                <div
                  key={event.id}
                  className="animate-fade-in"
                  style={{
                    display: 'flex', alignItems: 'center', gap: 8,
                    padding: '8px 10px',
                    background: 'rgba(255,255,255,0.02)',
                    borderRadius: 8,
                    border: '1px solid rgba(255,255,255,0.04)',
                  }}
                >
                  <EventBadge type={event.type} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{
                      fontSize: 11, color: 'rgba(255,255,255,0.65)', margin: 0,
                      overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                    }}>
                      {event.page}
                    </p>
                    <p style={{ fontSize: 10, color: 'rgba(255,255,255,0.3)', margin: '1px 0 0' }}>
                      {event.location} · {event.device}
                    </p>
                  </div>
                  <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.2)', whiteSpace: 'nowrap' }}>
                    {event.timestamp}
                  </span>
                </div>
              ))}
            </div>
          </ChartCard>
        </div>

        {/* ====== BOTTOM ROW ====== */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 16 }}>
          {/* Traffic Sources Pie Chart */}
          <ChartCard title="Traffic Sources" subtitle="Distribution by channel">
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie
                  data={trafficSources}
                  cx="50%" cy="50%"
                  innerRadius={48} outerRadius={75}
                  dataKey="value" paddingAngle={3} strokeWidth={0}
                >
                  {trafficSources.map((_, i) => (
                    <Cell key={i} fill={COLORS.chart[i % COLORS.chart.length]} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px 12px', justifyContent: 'center', marginTop: 8 }}>
              {trafficSources.map((s, i) => (
                <div key={s.name} style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 10, color: 'rgba(255,255,255,0.45)' }}>
                  <span style={{ width: 7, height: 7, borderRadius: 2, background: COLORS.chart[i] }} />
                  {s.name} {s.value}%
                </div>
              ))}
            </div>
          </ChartCard>

          {/* Geographic Breakdown */}
          <ChartCard title="Geographic Breakdown" subtitle="Users by country">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {geoData.map((g) => (
                <div key={g.country} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontSize: 16 }}>{g.flag}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 3 }}>
                      <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.65)' }}>{g.country}</span>
                      <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.35)' }}>{g.pct}%</span>
                    </div>
                    <div style={{ height: 4, background: 'rgba(255,255,255,0.06)', borderRadius: 2, overflow: 'hidden' }}>
                      <div style={{
                        height: '100%',
                        width: `${(g.pct / 40) * 100}%`,
                        background: `linear-gradient(90deg, ${COLORS.primary}, ${COLORS.accent})`,
                        borderRadius: 2,
                        transition: 'width 1s ease',
                      }} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </ChartCard>

          {/* Top Pages */}
          <ChartCard title="Top Pages" subtitle="By total page views">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {topPages.map((p, i) => (
                <div key={p.path} style={{
                  display: 'flex', alignItems: 'center', gap: 8,
                  padding: '7px 9px',
                  background: 'rgba(255,255,255,0.02)',
                  borderRadius: 7,
                }}>
                  <span style={{
                    width: 20, height: 20, borderRadius: 5,
                    background: `${COLORS.chart[i]}15`,
                    color: COLORS.chart[i],
                    fontSize: 10, fontWeight: 700,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    {i + 1}
                  </span>
                  <span style={{
                    flex: 1, fontSize: 11, color: 'rgba(255,255,255,0.6)',
                    fontFamily: 'monospace',
                    overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                  }}>
                    {p.path}
                  </span>
                  <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.45)', fontWeight: 600 }}>
                    {p.views.toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          </ChartCard>
        </div>

        {/* ====== FOOTER ====== */}
        <div style={{
          textAlign: 'center', padding: '28px 0 12px',
          marginTop: 28,
          borderTop: '1px solid rgba(255,255,255,0.04)',
        }}>
          <p style={{ color: 'rgba(255,255,255,0.2)', fontSize: 11 }}>
            Pulse Analytics · React + TypeScript + GraphQL + Node.js · By Vaishnavi Panchalingala
          </p>
        </div>
      </div>
    </div>
  );
}
