import React from 'react';
import { useApp } from '../context/AppContext';

const TRENDING = [
  { tag: '#ReactJS', count: '12.4K posts' },
  { tag: '#OpenSource', count: '8.1K posts' },
  { tag: '#DarkMode', count: '6.7K posts' },
  { tag: '#TypeScript', count: '5.9K posts' },
  { tag: '#WebDev', count: '4.2K posts' },
];

export default function RightPanel() {
  const { users, setSearchQuery, following, toggleFollow, currentUser, setActiveTab } = useApp();

  const suggestions = users.filter(u => u.id !== currentUser.id && !following.includes(u.id));
  const allFollowed = suggestions.length === 0;

  return (
    <aside className="right-panel">
      {/* Trending */}
      <div className="right-panel-section card" style={{ padding: '16px 14px', marginBottom: 16 }}>
        <div className="panel-title">Trending</div>
        {TRENDING.map(t => (
          <div className="trending-tag" key={t.tag} onClick={() => { setSearchQuery(t.tag.slice(1)); setActiveTab('explore'); }}>
            <div>
              <div className="trending-name">{t.tag}</div>
              <div className="trending-count">{t.count}</div>
            </div>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>›</span>
          </div>
        ))}
      </div>

      {/* People you may know */}
      <div className="right-panel-section card" style={{ padding: '16px 14px' }}>
        <div className="panel-title">People you may know</div>
        {allFollowed ? (
          <div style={{ textAlign: 'center', padding: '16px 8px', color: 'var(--text-muted)', fontSize: '0.83rem' }}>
            <div style={{ fontSize: '1.4rem', marginBottom: 8 }}>🎉</div>
            You're all caught up!
          </div>
        ) : (
          suggestions.map(u => (
            <div className="suggestion-item" key={u.id}>
              <div className="avatar sm" style={{ background: u.color }}>{u.avatar}</div>
              <div style={{ flex: 1 }}>
                <div className="suggestion-name">{u.name}</div>
                <div className="suggestion-handle">@{u.username}</div>
              </div>
              <button
                className="btn btn-primary btn-sm"
                style={{ borderRadius: 'var(--radius-full)', fontSize: '0.72rem', padding: '4px 12px' }}
                onClick={() => toggleFollow(u.id)}
              >
                Follow
              </button>
            </div>
          ))
        )}
      </div>
    </aside>
  );
}
