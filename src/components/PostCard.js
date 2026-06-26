import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { timeAgo } from '../utils/timeAgo';
import Avatar from './Avatar';
import Comments from './Comments';

export default function PostCard({ post }) {
  const { updatePost, deletePost, toggleLike, getUserById } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);
  const [editing, setEditing] = useState(false);
  const [editText, setEditText] = useState(post.content);
  const [showComments, setShowComments] = useState(false);
  const [likeAnim, setLikeAnim] = useState(0);
  const menuRef = useRef(null);

  const isOwn = post.userId === 'me';
  const liked = post.likes.includes('me');
  const user = getUserById(post.userId);

  useEffect(() => {
    const handler = e => { if (menuRef.current && !menuRef.current.contains(e.target)) setMenuOpen(false); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleLike = () => {
    toggleLike(post.id);
    setLikeAnim(a => a + 1);
  };

  const saveEdit = () => {
    if (!editText.trim()) return;
    updatePost(post.id, editText.trim());
    setEditing(false);
  };

  return (
    <div className="card post-card">
      {/* Header */}
      <div className="post-header">
        <Avatar userId={post.userId} />
        <div className="post-meta">
          <div className="post-author">{user.name}</div>
          <div className="post-handle-time">
            @{user.username} · {timeAgo(post.createdAt)}
            {post.edited && <span className="post-edited">(edited)</span>}
          </div>
        </div>
        {isOwn && (
          <div className="post-menu-wrap" ref={menuRef}>
            <button className="btn-icon" onClick={() => setMenuOpen(o => !o)} title="More options">⋯</button>
            {menuOpen && (
              <div className="post-menu">
                <button onClick={() => { setEditing(true); setMenuOpen(false); }}>✏️ Edit</button>
                <button className="danger" onClick={() => deletePost(post.id)}>🗑 Delete</button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Content */}
      {editing ? (
        <>
          <textarea
            className="edit-area"
            value={editText}
            onChange={e => setEditText(e.target.value)}
            autoFocus
          />
          <div className="edit-actions">
            <button className="btn btn-primary btn-sm" onClick={saveEdit}>Save</button>
            <button className="btn btn-ghost btn-sm" onClick={() => { setEditing(false); setEditText(post.content); }}>Cancel</button>
          </div>
        </>
      ) : (
        <div className="post-content">{post.content}</div>
      )}

      {/* Actions */}
      <div className="post-actions">
        <button
          className={`action-btn ${liked ? 'liked' : ''}`}
          onClick={handleLike}
        >
          <span key={likeAnim} className="like-heart-anim">{liked ? '❤️' : '🤍'}</span>
          <span className="like-count-wrap">
            <span key={`count-${post.likes.length}`} className="like-count-tick">
              {post.likes.length > 0 && post.likes.length}
            </span>
          </span>
        </button>
        <button
          className={`action-btn ${showComments ? 'active' : ''}`}
          onClick={() => setShowComments(v => !v)}
          style={showComments ? { color: 'var(--accent-light)' } : {}}
        >
          <span>💬</span>
          {post.comments.length > 0 && post.comments.length}
        </button>
        <button className="action-btn" onClick={() => { navigator.clipboard.writeText(post.content); }}>
          <span>🔗</span>
        </button>
      </div>

      {/* Comments */}
      {showComments && <Comments postId={post.id} comments={post.comments} />}
    </div>
  );
}
