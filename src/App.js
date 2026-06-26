import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import Sidebar from './components/Sidebar';
import RightPanel from './components/RightPanel';
import MobileNav from './components/MobileNav';
import Feed from './components/Feed';
import Explore from './components/Explore';
import Notifications from './components/Notifications';
import Profile from './components/Profile';
import Toast from './components/Toast';
import NotificationBell from './components/NotificationBell';
import './index.css';

function PageContent() {
  const { activeTab } = useApp();
  switch (activeTab) {
    case 'feed':          return <Feed />;
    case 'explore':       return <Explore />;
    case 'notifications': return <Notifications />;
    case 'profile':       return <Profile />;
    default:              return <Feed />;
  }
}

function AppInner() {
  const { theme } = useApp();
  return (
    <div data-theme={theme} className="app-layout">
      <Sidebar />
      <main className="main-content" style={{ paddingBottom: 80 }}>
        <div className="main-header">
          <NotificationBell />
        </div>
        <PageContent />
      </main>
      <RightPanel />
      <MobileNav />
      <Toast />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppInner />
    </AppProvider>
  );
}
