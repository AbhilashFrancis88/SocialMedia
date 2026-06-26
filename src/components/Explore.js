import React from 'react';
import { useApp } from '../context/AppContext';
import PostCard from './PostCard';

export default function Explore() {
  const { posts, searchQuery, setSearchQuery } = useApp();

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
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
          autoFocus
        />
        {searchQuery && (
          <button className="btn-icon" onClick={() => setSearchQuery('')} style={{ fontSize: '0.8rem' }}>✕</button>
        )}
      </div>

      {searchQuery && (
        <div style={{ marginBottom: 12, fontSize: '0.82rem', color: 'var(--text-muted)' }}>
          {posts.length} result{posts.length !== 1 ? 's' : ''} for "<strong style={{ color: 'var(--text-secondary)' }}>{searchQuery}</strong>"
        </div>
      )}

      {posts.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">🔭</div>
          <div className="empty-text">{searchQuery ? 'No posts match your search.' : 'Nothing to explore yet.'}</div>
        </div>
      ) : (
        posts.map(p => <PostCard key={p.id} post={p} />)
      )}
    </div>
  );
}
