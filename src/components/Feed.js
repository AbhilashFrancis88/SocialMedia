import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import Composer from './Composer';
import PostCard from './PostCard';

export default function Feed() {
  const { posts } = useApp();
  const [tab, setTab] = useState('for-you');

  return (
    <div>
      <div className="tab-bar">
        <button className={`tab-btn ${tab === 'for-you' ? 'active' : ''}`} onClick={() => setTab('for-you')}>For you</button>
        <button className={`tab-btn ${tab === 'following' ? 'active' : ''}`} onClick={() => setTab('following')}>Following</button>
      </div>
      <Composer />
      {posts.length === 0 ? (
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
