import React from 'react';
import { useApp } from '../context/AppContext';

const NAV = [
  { id: 'feed',          icon: '🏠' },
  { id: 'explore',       icon: '🔭' },
  { id: 'notifications', icon: '🔔' },
  { id: 'profile',       icon: '👤' },
];

export default function MobileNav() {
  const { activeTab, setActiveTab, notifications } = useApp();
  const unread = notifications.filter(n => !n.read).length;

  return (
    <nav className="mobile-nav">
      {NAV.map(item => (
        <button
          key={item.id}
          onClick={() => setActiveTab(item.id)}
          style={{
            background: 'transparent', border: 'none', cursor: 'pointer',
            fontSize: '1.4rem', padding: '4px 12px', position: 'relative',
            opacity: activeTab === item.id ? 1 : 0.45,
          }}
        >
          {item.icon}
          {item.id === 'notifications' && unread > 0 && (
            <span style={{
              position: 'absolute', top: 0, right: 6,
              background: 'var(--accent)', color: '#fff',
              fontSize: '0.6rem', fontWeight: 700, padding: '1px 4px',
              borderRadius: 99,
            }}>{unread}</span>
          )}
        </button>
      ))}
    </nav>
  );
}
