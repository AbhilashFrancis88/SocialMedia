import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import Composer from './Composer';
import PostCard from './PostCard';
import Skeleton from './Skeleton';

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
      <Skeleton width="90%" height={14} style={{ marginBottom: 8 }} />
      <Skeleton width="70%" height={14} style={{ marginBottom: 14 }} />
      <div style={{ display: 'flex', gap: 8, paddingTop: 12, borderTop: '1px solid var(--border)' }}>
        <Skeleton width={50} height={24} style={{ borderRadius: 'var(--radius-sm)' }} />
        <Skeleton width={50} height={24} style={{ borderRadius: 'var(--radius-sm)' }} />
        <Skeleton width={50} height={24} style={{ borderRadius: 'var(--radius-sm)' }} />
      </div>
    </div>
  );
}

export default function Feed() {
  const { posts } = useApp();
  const [tab, setTab] = useState('for-you');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div>
      <div className="tab-bar">
        <button className={`tab-btn ${tab === 'for-you' ? 'active' : ''}`} onClick={() => setTab('for-you')}>For you</button>
        <button className={`tab-btn ${tab === 'following' ? 'active' : ''}`} onClick={() => setTab('following')}>Following</button>
      </div>
      <Composer />
      {loading ? (
        [0, 1, 2].map(i => <SkeletonPostCard key={i} />)
      ) : posts.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📭</div>
          <div className="empty-text">No posts yet. Be the first to share something!</div>
        </div>
      ) : (
        posts.map(p => <PostCard key={p.id} post={p} />)
      )}
    </div>
  );
}
