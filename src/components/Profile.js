import React from 'react';
import { useApp } from '../context/AppContext';
import PostCard from './PostCard';

export default function Profile() {
  const { currentUser, allPosts } = useApp();
  const myPosts = allPosts.filter(p => p.userId === 'me');
  const totalLikes = myPosts.reduce((sum, p) => sum + p.likes.length, 0);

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
