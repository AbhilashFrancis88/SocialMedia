import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import PostCard from './PostCard';
import Skeleton from './Skeleton';

function SkeletonProfile() {
  return (
    <div className="card profile-header" style={{ marginBottom: 16 }}>
      <Skeleton variant="circular" width={80} height={80} style={{ margin: '0 auto 12px' }} />
      <Skeleton width={140} height={20} style={{ margin: '0 auto 8px' }} />
      <Skeleton width={100} height={14} style={{ margin: '0 auto 10px' }} />
      <Skeleton width={260} height={14} style={{ margin: '0 auto' }} />
      <div className="profile-stats" style={{ marginTop: 16 }}>
        {[0, 1, 2, 3].map(i => (
          <div key={i} style={{ textAlign: 'center' }}>
            <Skeleton width={40} height={22} style={{ margin: '0 auto 4px' }} />
            <Skeleton width={36} height={10} style={{ margin: '0 auto' }} />
          </div>
        ))}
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
      <Skeleton width="85%" height={14} style={{ marginBottom: 14 }} />
      <div style={{ display: 'flex', gap: 8, paddingTop: 12, borderTop: '1px solid var(--border)' }}>
        <Skeleton width={50} height={24} style={{ borderRadius: 'var(--radius-sm)' }} />
        <Skeleton width={50} height={24} style={{ borderRadius: 'var(--radius-sm)' }} />
      </div>
    </div>
  );
}

export default function Profile() {
  const { currentUser, allPosts } = useApp();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  const myPosts = allPosts.filter(p => p.userId === 'me');
  const totalLikes = myPosts.reduce((sum, p) => sum + p.likes.length, 0);

  if (loading) {
    return (
      <div>
        <SkeletonProfile />
        <div className="section-header">
          <Skeleton width={100} height={18} />
        </div>
        {[0, 1].map(i => <SkeletonPostCard key={i} />)}
      </div>
    );
  }

  return (
    <div>
      <div className="card profile-header" style={{ marginBottom: 16 }}>
        <div className="profile-avatar-lg" style={{ background: currentUser.color }}>
          {currentUser.avatar}
        </div>
        <div className="profile-name">{currentUser.name}</div>
        <div className="profile-handle">@{currentUser.username}</div>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: 10, maxWidth: 320, margin: '10px auto 0' }}>
          Building things on the internet. Passionate about great software and good design.
        </p>
        <div className="profile-stats">
          <div>
            <div className="stat-val">{myPosts.length}</div>
            <div className="stat-label">Posts</div>
          </div>
          <div>
            <div className="stat-val">128</div>
            <div className="stat-label">Followers</div>
          </div>
          <div>
            <div className="stat-val">94</div>
            <div className="stat-label">Following</div>
          </div>
          <div>
            <div className="stat-val">{totalLikes}</div>
            <div className="stat-label">Likes</div>
          </div>
        </div>
      </div>

      <div className="section-header">
        <span className="section-title">Your posts</span>
      </div>

      {myPosts.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">✍️</div>
          <div className="empty-text">You haven't posted anything yet. Share something from the Home tab!</div>
        </div>
      ) : (
        myPosts.map(p => <PostCard key={p.id} post={p} />)
      )}
    </div>
  );
}
