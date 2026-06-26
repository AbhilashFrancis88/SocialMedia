import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { timeAgo } from '../utils/timeAgo';

export default function NotificationBell() {
  const { notifications, markNotificationRead, markAllRead } = useApp();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const unread = notifications.filter(n => !n.read).length;

  useEffect(() => {
    const handler = e => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <div className="notif-bell-wrap" ref={ref}>
      <button className="notif-bell-btn" onClick={() => setOpen(o => !o)} title="Notifications">
        <span>🔔</span>
        {unread > 0 && <span className="notif-bell-badge">{unread}</span>}
      </button>

      {open && (
        <div className="notif-bell-dropdown">
          <div className="notif-bell-header">
            <span className="notif-bell-title">Notifications</span>
            {unread > 0 && (
              <button className="btn btn-ghost btn-sm" onClick={markAllRead}>
                Mark all as read
              </button>
            )}
          </div>
          <div className="notif-bell-list">
            {notifications.length === 0 ? (
              <div className="notif-bell-empty">No notifications yet.</div>
            ) : (
              notifications.map(n => (
                <div
                  key={n.id}
                  className={`notif-bell-item ${!n.read ? 'unread' : ''}`}
                  onClick={() => markNotificationRead(n.id)}
                >
                  <span className="notif-icon">{n.icon}</span>
                  <div style={{ flex: 1 }}>
                    <div className="notif-text">{n.text}</div>
                    <div className="notif-time">{timeAgo(n.createdAt)}</div>
                  </div>
                  {!n.read && <span className="notif-bell-dot" />}
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
