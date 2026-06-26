import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import Avatar from './Avatar';

function timeAgo(iso) {
  const diff = Date.now() - new Date(iso).getTime();
  const m = Math.floor(diff / 60000);
  if (m < 1) return 'just now';
  if (m < 60) return `${m}m`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h`;
  return `${Math.floor(h / 24)}d`;
}

function CommentItem({ postId, comment }) {
  const { editComment, deleteComment, currentUser, getUserById } = useApp();
  const [editing, setEditing] = useState(false);
  const [editText, setEditText] = useState(comment.text);
  const isOwn = comment.userId === 'me';
  const user = getUserById(comment.userId);

  const saveEdit = () => {
    if (!editText.trim()) return;
    editComment(postId, comment.id, editText.trim());
    setEditing(false);
  };

  return (
    <div className="comment-item">
      <Avatar userId={comment.userId} size="sm" />
      <div className="comment-bubble" style={{ flex: 1 }}>
        <div className="comment-author">{user.name}</div>
        {editing ? (
          <>
            <textarea
              className="comment-edit-input"
              value={editText}
              onChange={e => setEditText(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); saveEdit(); } if (e.key === 'Escape') setEditing(false); }}
              autoFocus
              rows={2}
            />
            <div style={{ display: 'flex', gap: 6, marginTop: 4 }}>
              <button className="btn btn-primary btn-sm" style={{ borderRadius: 6 }} onClick={saveEdit}>Save</button>
              <button className="btn btn-ghost btn-sm" style={{ borderRadius: 6 }} onClick={() => setEditing(false)}>Cancel</button>
            </div>
          </>
        ) : (
          <div className="comment-text">{comment.text}{comment.edited && <span className="post-edited">(edited)</span>}</div>
        )}
        <div className="comment-meta">
          <span className="comment-time">{timeAgo(comment.createdAt)}</span>
          {isOwn && !editing && (
            <div className="comment-actions">
              <button className="comment-action-btn" onClick={() => setEditing(true)}>Edit</button>
              <button className="comment-action-btn danger" onClick={() => deleteComment(postId, comment.id)}>Delete</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Comments({ postId, comments }) {
  const { addComment } = useApp();
  const [text, setText] = useState('');

  const submit = () => {
    if (!text.trim()) return;
    addComment(postId, text.trim());
    setText('');
  };

  return (
    <div className="comments-section">
      <div className="comment-input-row">
        <textarea
          className="comment-input"
          placeholder="Add a comment… (Enter to send)"
          value={text}
          onChange={e => setText(e.target.value)}
          rows={1}
          onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); submit(); } }}
        />
        <button className="btn btn-primary btn-sm" onClick={submit} disabled={!text.trim()} style={{ borderRadius: 8, alignSelf: 'flex-end' }}>
          Post
        </button>
      </div>
      {comments.map(c => (
        <CommentItem key={c.id} postId={postId} comment={c} />
      ))}
    </div>
  );
}
