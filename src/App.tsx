import { useState } from 'react';
import LoginPage from './components/LoginPage';
import Dashboard from './components/Dashboard';

export default function App() {
  const [user, setUser] = useState<{ name: string; role: string } | null>(null);

  if (!user) {
    return (
      <LoginPage
        onLogin={(name, role) => setUser({ name, role })}
      />
    );
  }

  return (
    <Dashboard
      userName={user.name}
      userRole={user.role}
      onLogout={() => setUser(null)}
    />
  );
}
