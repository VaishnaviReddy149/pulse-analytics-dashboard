import React, { useState } from 'react';
import { Zap } from 'lucide-react';
import { TEST_CREDENTIALS } from '../data/constants';

interface LoginPageProps {
  onLogin: (name: string, role: string) => void;
}

export default function LoginPage({ onLogin }: LoginPageProps) {
  const [email, setEmail] = useState('demo@cube-analytics.com');
  const [password, setPassword] = useState('CubeDemo2025!');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = () => {
    setError('');
    setLoading(true);

    // Simulate API auth call
    setTimeout(() => {
      const user = TEST_CREDENTIALS.find(
        (u) => u.email === email && u.password === password
      );

      if (user) {
        onLogin(user.name, user.role);
      } else {
        setError('Invalid credentials. Try: demo@cube-analytics.com / CubeDemo2025!');
        setLoading(false);
      }
    }, 600);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleLogin();
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #0f0f23 0%, #1a1a3e 50%, #0f0f23 100%)',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Background decorations */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(circle at 30% 20%, rgba(99,102,241,0.12) 0%, transparent 50%), radial-gradient(circle at 70% 80%, rgba(6,182,212,0.08) 0%, transparent 50%)',
      }} />
      <div style={{
        position: 'absolute', top: '10%', left: '5%',
        width: 300, height: 300, borderRadius: '50%',
        background: 'rgba(99,102,241,0.03)',
        border: '1px solid rgba(99,102,241,0.06)',
        animation: 'float 6s ease-in-out infinite',
      }} />
      <div style={{
        position: 'absolute', bottom: '15%', right: '8%',
        width: 200, height: 200, borderRadius: '50%',
        background: 'rgba(6,182,212,0.03)',
        border: '1px solid rgba(6,182,212,0.06)',
        animation: 'float 8s ease-in-out infinite reverse',
      }} />

      {/* Login Card */}
      <div className="animate-slide-up" style={{
        position: 'relative',
        width: 420, padding: 40,
        background: 'rgba(255,255,255,0.04)',
        backdropFilter: 'blur(40px)',
        border: '1px solid rgba(255,255,255,0.08)',
        borderRadius: 20,
        boxShadow: '0 32px 64px rgba(0,0,0,0.4)',
      }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
            <div style={{
              width: 44, height: 44, borderRadius: 14,
              background: 'linear-gradient(135deg, #6366f1, #06b6d4)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 8px 24px rgba(99,102,241,0.3)',
            }}>
              <Zap size={22} color="white" />
            </div>
            <span style={{ fontSize: 26, fontWeight: 700, color: 'white', letterSpacing: '-0.02em' }}>
              Pulse Analytics
            </span>
          </div>
          <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: 14, marginTop: 8 }}>
            Real-time analytics dashboard
          </p>
        </div>

        {/* Error Message */}
        {error && (
          <div style={{
            padding: '10px 14px',
            background: 'rgba(239,68,68,0.1)',
            border: '1px solid rgba(239,68,68,0.25)',
            borderRadius: 10, color: '#fca5a5', fontSize: 13,
            marginBottom: 16,
          }}>
            {error}
          </div>
        )}

        {/* Email */}
        <div style={{ marginBottom: 16 }}>
          <label style={{
            display: 'block', color: 'rgba(255,255,255,0.55)',
            fontSize: 13, marginBottom: 6, fontWeight: 500,
          }}>
            Email
          </label>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onKeyDown={handleKeyDown}
            type="email"
            style={{
              width: '100%', padding: '12px 14px',
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(255,255,255,0.12)',
              borderRadius: 10, color: 'white', fontSize: 14,
              outline: 'none', boxSizing: 'border-box',
              transition: 'border-color 0.2s',
            }}
            onFocus={(e) => (e.target.style.borderColor = 'rgba(99,102,241,0.5)')}
            onBlur={(e) => (e.target.style.borderColor = 'rgba(255,255,255,0.12)')}
          />
        </div>

        {/* Password */}
        <div style={{ marginBottom: 28 }}>
          <label style={{
            display: 'block', color: 'rgba(255,255,255,0.55)',
            fontSize: 13, marginBottom: 6, fontWeight: 500,
          }}>
            Password
          </label>
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={handleKeyDown}
            type="password"
            style={{
              width: '100%', padding: '12px 14px',
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(255,255,255,0.12)',
              borderRadius: 10, color: 'white', fontSize: 14,
              outline: 'none', boxSizing: 'border-box',
              transition: 'border-color 0.2s',
            }}
            onFocus={(e) => (e.target.style.borderColor = 'rgba(99,102,241,0.5)')}
            onBlur={(e) => (e.target.style.borderColor = 'rgba(255,255,255,0.12)')}
          />
        </div>

        {/* Submit */}
        <button
          onClick={handleLogin}
          disabled={loading}
          style={{
            width: '100%', padding: 14,
            background: loading ? 'rgba(99,102,241,0.5)' : 'linear-gradient(135deg, #6366f1, #4f46e5)',
            color: 'white', border: 'none', borderRadius: 12,
            fontSize: 15, fontWeight: 600,
            cursor: loading ? 'wait' : 'pointer',
            boxShadow: '0 4px 20px rgba(99,102,241,0.3)',
            transition: 'all 0.2s',
          }}
        >
          {loading ? 'Authenticating...' : 'Sign In'}
        </button>

        {/* Credentials hint */}
        <div style={{
          marginTop: 24, padding: 16,
          background: 'rgba(99,102,241,0.06)',
          borderRadius: 12,
          border: '1px solid rgba(99,102,241,0.12)',
        }}>
          <p style={{
            color: 'rgba(255,255,255,0.45)', fontSize: 11,
            margin: '0 0 8px', fontWeight: 600,
            textTransform: 'uppercase', letterSpacing: '0.05em',
          }}>
            Test Credentials
          </p>
          <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: 12, margin: '0 0 3px' }}>
            <strong style={{ color: 'rgba(255,255,255,0.5)' }}>Admin:</strong> demo@cube-analytics.com / CubeDemo2025!
          </p>
          <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: 12, margin: 0 }}>
            <strong style={{ color: 'rgba(255,255,255,0.5)' }}>Viewer:</strong> viewer@cube-analytics.com / CubeView2025!
          </p>
        </div>
      </div>
    </div>
  );
}
