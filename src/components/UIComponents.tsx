import React from 'react';
import { ArrowUpRight, ArrowDownRight, LucideIcon } from 'lucide-react';
import { COLORS } from '../data/constants';

// ============================================
// MetricCard — KPI display with trend indicator
// ============================================
interface MetricCardProps {
  icon: LucideIcon;
  label: string;
  value: number | string;
  delta: number;
  color: string;
  prefix?: string;
}

export function MetricCard({ icon: Icon, label, value, delta, color, prefix = '' }: MetricCardProps) {
  const isPositive = delta > 0;

  return (
    <div
      className="animate-fade-in"
      style={{
        background: 'rgba(255,255,255,0.03)',
        border: '1px solid rgba(255,255,255,0.06)',
        borderRadius: 14,
        padding: '18px 20px',
        transition: 'all 0.3s ease',
        cursor: 'default',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = 'rgba(255,255,255,0.06)';
        e.currentTarget.style.borderColor = `${color}30`;
        e.currentTarget.style.transform = 'translateY(-2px)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = 'rgba(255,255,255,0.03)';
        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)';
        e.currentTarget.style.transform = 'translateY(0)';
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <div>
          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 12, margin: '0 0 6px', fontWeight: 500 }}>
            {label}
          </p>
          <p style={{ color: 'white', fontSize: 26, margin: 0, fontWeight: 700, letterSpacing: '-0.02em' }}>
            {prefix}{typeof value === 'number' ? value.toLocaleString() : value}
          </p>
        </div>
        <div style={{
          width: 38, height: 38, borderRadius: 10,
          background: `${color}15`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Icon size={18} color={color} />
        </div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 10 }}>
        {isPositive
          ? <ArrowUpRight size={13} color={COLORS.success} />
          : <ArrowDownRight size={13} color={COLORS.danger} />
        }
        <span style={{
          color: isPositive ? COLORS.success : COLORS.danger,
          fontSize: 12, fontWeight: 600,
        }}>
          {isPositive ? '+' : ''}{delta}%
        </span>
        <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: 11, marginLeft: 2 }}>
          vs prior
        </span>
      </div>
    </div>
  );
}

// ============================================
// ChartCard — Container for chart widgets
// ============================================
interface ChartCardProps {
  title: string;
  subtitle?: string;
  extra?: React.ReactNode;
  children: React.ReactNode;
}

export function ChartCard({ title, subtitle, extra, children }: ChartCardProps) {
  return (
    <div style={{
      background: 'rgba(255,255,255,0.03)',
      border: '1px solid rgba(255,255,255,0.06)',
      borderRadius: 14,
      padding: 20,
      height: '100%',
    }}>
      <div style={{
        display: 'flex', justifyContent: 'space-between',
        alignItems: 'center', marginBottom: 16,
        flexWrap: 'wrap', gap: 8,
      }}>
        <div>
          <h3 style={{ color: 'white', fontSize: 15, margin: 0, fontWeight: 600 }}>{title}</h3>
          {subtitle && (
            <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: 12, margin: '4px 0 0' }}>{subtitle}</p>
          )}
        </div>
        {extra}
      </div>
      {children}
    </div>
  );
}

// ============================================
// EventBadge — Color-coded event type label
// ============================================
const BADGE_STYLES: Record<string, { bg: string; color: string; label: string }> = {
  pageview: { bg: '#6366f120', color: '#818cf8', label: 'View' },
  conversion: { bg: '#10b98120', color: '#34d399', label: 'Convert' },
  signup: { bg: '#06b6d420', color: '#22d3ee', label: 'Signup' },
  api_call: { bg: '#f59e0b20', color: '#fbbf24', label: 'API' },
  error: { bg: '#ef444420', color: '#f87171', label: 'Error' },
};

export function EventBadge({ type }: { type: string }) {
  const style = BADGE_STYLES[type] || BADGE_STYLES.pageview;
  return (
    <span style={{
      padding: '2px 7px',
      background: style.bg,
      color: style.color,
      fontSize: 10,
      fontWeight: 600,
      borderRadius: 5,
      textTransform: 'uppercase',
      letterSpacing: '0.03em',
    }}>
      {style.label}
    </span>
  );
}

// ============================================
// LiveDot — Animated live indicator
// ============================================
export function LiveDot() {
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 5,
      color: COLORS.success, fontSize: 11, fontWeight: 500,
    }}>
      <span style={{
        width: 6, height: 6, borderRadius: '50%',
        background: COLORS.success,
        animation: 'pulse-dot 2s infinite',
        boxShadow: `0 0 6px ${COLORS.success}`,
      }} />
      Live
    </span>
  );
}

// ============================================
// CustomTooltip — Glassmorphism chart tooltip
// ============================================
export function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: 'rgba(15,15,35,0.95)',
      border: '1px solid rgba(255,255,255,0.1)',
      borderRadius: 10,
      padding: '10px 14px',
      backdropFilter: 'blur(10px)',
    }}>
      <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11, margin: '0 0 4px' }}>{label}</p>
      {payload.map((p: any, i: number) => (
        <p key={i} style={{ color: p.color, fontSize: 13, margin: '2px 0', fontWeight: 500 }}>
          {p.name}: {typeof p.value === 'number' ? p.value.toLocaleString() : p.value}
        </p>
      ))}
    </div>
  );
}
