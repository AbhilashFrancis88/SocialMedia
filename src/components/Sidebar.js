import React from 'react';
import { useApp } from '../context/AppContext';

const NAV = [
  { id: 'feed',          icon: '🏠', label: 'Home' },
  { id: 'explore',       icon: '🔭', label: 'Explore' },
  { id: 'notifications', icon: '🔔', label: 'Notifications' },
  { id: 'profile',       icon: '👤', label: 'Profile' },
];

export default function Sidebar() {
  const { activeTab, setActiveTab, theme, toggleTheme, currentUser, notifications } = useApp();
  const unread = notifications.filter(n => !n.read).length;

  return (
    <aside className="sidebar">
      <div className="logo">
        <svg className="logo-icon" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
          <rect width="32" height="32" rx="7" fill="currentColor"/>
          <path d="M4 17H10L12.5 10L16 24L19.5 8L22 17H28" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        Pulse<span>.</span>
      </div>

      {NAV.map(item => (
        <button
          key={item.id}
          className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
          onClick={() => setActiveTab(item.id)}
        >
          <span className="nav-icon">{item.icon}</span>
          {item.label}
          {item.id === 'notifications' && unread > 0 && (
            <span className="nav-badge">{unread}</span>
          )}
        </button>
      ))}

      <div style={{ flex: 1 }} />

      <button className="theme-toggle" onClick={toggleTheme}>
        <span>{theme === 'dark' ? '☀️' : '🌙'}</span>
        {theme === 'dark' ? 'Light mode' : 'Dark mode'}
      </button>

      <div className="sidebar-user">
        <div className="avatar" style={{ background: currentUser.color }}>
          {currentUser.avatar}
        </div>
        <div>
          <div className="sidebar-user-name">{currentUser.name}</div>
          <div className="sidebar-user-handle">@{currentUser.username}</div>
        </div>
      </div>
    </aside>
  );
}
