import React from 'react';
import { useApp } from '../context/AppContext';

function timeAgo(iso) {
  const diff = Date.now() - new Date(iso).getTime();
  const m = Math.floor(diff / 60000);
  if (m < 1) return 'just now';
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  return `${Math.floor(h / 24)}d ago`;
}

const SAMPLE_NOTIFS = [
  { id: 'n1', icon: '❤️', text: 'Alex Rivera liked your post.', createdAt: new Date(Date.now() - 300000).toISOString(), read: false },
  { id: 'n2', icon: '💬', text: 'Sam Chen commented on your post.', createdAt: new Date(Date.now() - 900000).toISOString(), read: false },
  { id: 'n3', icon: '👤', text: 'Jordan Lee started following you.', createdAt: new Date(Date.now() - 3600000).toISOString(), read: true },
];

export default function Notifications() {
  const { notifications, markAllRead } = useApp();
  const all = [...SAMPLE_NOTIFS, ...notifications];
  const unread = all.filter(n => !n.read).length;

  return (
    <div>
      <div className="section-header">
        <span className="section-title">Notifications</span>
        {unread > 0 && (
          <button className="btn btn-ghost btn-sm" onClick={markAllRead}>Mark all read</button>
        )}
      </div>
      {all.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">🔔</div>
          <div className="empty-text">No notifications yet.</div>
        </div>
      ) : (
        <div className="card" style={{ padding: '8px' }}>
          {all.map((n, i) => (
            <React.Fragment key={n.id}>
              <div className={`notif-item ${!n.read ? 'unread' : ''}`}>
                <span className="notif-icon">{n.icon}</span>
                <div>
                  <div className="notif-text">{n.text}</div>
                  <div className="notif-time">{timeAgo(n.createdAt)}</div>
                </div>
              </div>
              {i < all.length - 1 && <div className="divider" />}
            </React.Fragment>
          ))}
        </div>
      )}
    </div>
  );
}
