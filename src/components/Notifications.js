import React from 'react';
import { useApp } from '../context/AppContext';
import { timeAgo } from '../utils/timeAgo';

export default function Notifications() {
  const { notifications, markAllRead, markNotificationRead } = useApp();
  const unread = notifications.filter(n => !n.read).length;

  return (
    <div>
      <div className="section-header">
        <span className="section-title">Notifications</span>
        {unread > 0 && (
          <button className="btn btn-ghost btn-sm" onClick={markAllRead}>Mark all read</button>
        )}
      </div>
      {notifications.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">🔔</div>
          <div className="empty-text">No notifications yet.</div>
        </div>
      ) : (
        <div className="card" style={{ padding: '8px' }}>
          {notifications.map((n, i) => (
            <React.Fragment key={n.id}>
              <div
                className={`notif-item ${!n.read ? 'unread' : ''}`}
                onClick={() => !n.read && markNotificationRead(n.id)}
                style={{ cursor: !n.read ? 'pointer' : 'default' }}
              >
                <span className="notif-icon">{n.icon}</span>
                <div>
                  <div className="notif-text">{n.text}</div>
                  <div className="notif-time">{timeAgo(n.createdAt)}</div>
                </div>
              </div>
              {i < notifications.length - 1 && <div className="divider" />}
            </React.Fragment>
          ))}
        </div>
      )}
    </div>
  );
}
