import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import PostCard from './PostCard';
import Avatar from './Avatar';
import Skeleton from './Skeleton';

function SkeletonUserCard() {
  return (
    <div className="suggestion-item" style={{ cursor: 'default' }}>
      <Skeleton variant="circular" width={36} height={36} />
      <div style={{ flex: 1 }}>
        <Skeleton width={100} height={14} />
        <Skeleton width={70} height={12} style={{ marginTop: 4 }} />
      </div>
    </div>
  );
}

function SkeletonPostCard() {
  return (
    <div className="card post-card">
      <div className="post-header">
        <Skeleton variant="circular" width={36} height={36} />
        <div className="post-meta" style={{ flex: 1 }}>
          <Skeleton width={120} height={14} />
          <Skeleton width={180} height={12} style={{ marginTop: 4 }} />
        </div>
      </div>
      <Skeleton width="100%" height={14} style={{ marginBottom: 8 }} />
      <Skeleton width="85%" height={14} style={{ marginBottom: 8 }} />
      <Skeleton width="60%" height={14} style={{ marginBottom: 14 }} />
      <div style={{ display: 'flex', gap: 8, paddingTop: 12, borderTop: '1px solid var(--border)' }}>
        <Skeleton width={50} height={24} style={{ borderRadius: 'var(--radius-sm)' }} />
        <Skeleton width={50} height={24} style={{ borderRadius: 'var(--radius-sm)' }} />
        <Skeleton width={50} height={24} style={{ borderRadius: 'var(--radius-sm)' }} />
      </div>
    </div>
  );
}

export default function Explore() {
  const { posts, users, searchQuery, setSearchQuery, following, toggleFollow, currentUser } = useApp();
  const [inputValue, setInputValue] = useState(searchQuery);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => setSearchQuery(inputValue), 300);
    return () => clearTimeout(timer);
  }, [inputValue, setSearchQuery]);

  const filteredUsers = searchQuery.trim()
    ? users.filter(u =>
        u.id !== currentUser.id &&
        (u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
         u.username.toLowerCase().includes(searchQuery.toLowerCase()))
      )
    : [];

  const noResults = searchQuery.trim() && posts.length === 0 && filteredUsers.length === 0;

  return (
    <div>
      <div className="section-header" style={{ marginBottom: 16 }}>
        <span className="section-title">Explore</span>
      </div>

      <div className="search-bar" style={{ marginBottom: 20 }}>
        <span className="search-icon">🔍</span>
        <input
          type="text"
          placeholder="Search posts and people…"
          value={inputValue}
          onChange={e => setInputValue(e.target.value)}
          autoFocus
        />
        {inputValue && (
          <button className="btn-icon" onClick={() => { setInputValue(''); setSearchQuery(''); }} style={{ fontSize: '0.8rem' }}>✕</button>
        )}
      </div>

      {loading ? (
        <>
          {[0, 1, 2].map(i => <SkeletonUserCard key={`su-${i}`} />)}
          {[0, 1].map(i => <SkeletonPostCard key={`sp-${i}`} />)}
        </>
      ) : (
        <>
          {searchQuery && (
            <div style={{ marginBottom: 12, fontSize: '0.82rem', color: 'var(--text-muted)' }}>
              {posts.length + filteredUsers.length} result{posts.length + filteredUsers.length !== 1 ? 's' : ''} for "<strong style={{ color: 'var(--text-secondary)' }}>{searchQuery}</strong>"
            </div>
          )}

          {filteredUsers.length > 0 && (
            <div style={{ marginBottom: 16 }}>
              <div className="section-header" style={{ marginBottom: 8 }}>
                <span className="section-title" style={{ fontSize: '0.9rem' }}>People</span>
              </div>
              <div className="card" style={{ padding: '8px 12px' }}>
                {filteredUsers.map(u => (
                  <div className="suggestion-item" key={u.id}>
                    <Avatar userId={u.id} />
                    <div style={{ flex: 1 }}>
                      <div className="suggestion-name">{u.name}</div>
                      <div className="suggestion-handle">@{u.username}</div>
                    </div>
                    <button
                      className={`btn btn-sm ${following.includes(u.id) ? 'btn-ghost' : 'btn-primary'}`}
                      style={{ borderRadius: 'var(--radius-full)', fontSize: '0.72rem', padding: '4px 12px' }}
                      onClick={() => toggleFollow(u.id)}
                    >
                      {following.includes(u.id) ? 'Following' : 'Follow'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {searchQuery && posts.length > 0 && (
            <div className="section-header" style={{ marginBottom: 8 }}>
              <span className="section-title" style={{ fontSize: '0.9rem' }}>Posts</span>
            </div>
          )}

          {noResults ? (
            <div className="empty-state">
              <div className="empty-icon">🔭</div>
              <div className="empty-text">No results found for "{searchQuery}"</div>
            </div>
          ) : posts.length === 0 && !searchQuery ? (
            <div className="empty-state">
              <div className="empty-icon">🔭</div>
              <div className="empty-text">Nothing to explore yet.</div>
            </div>
          ) : (
            posts.map(p => <PostCard key={p.id} post={p} />)
          )}
        </>
      )}
    </div>
  );
}
