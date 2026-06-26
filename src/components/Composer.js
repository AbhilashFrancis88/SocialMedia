import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import Avatar from './Avatar';

const MAX = 280;

export default function Composer() {
  const { createPost, currentUser } = useApp();
  const [text, setText] = useState('');
  const remaining = MAX - text.length;

  const handleSubmit = () => {
    if (!text.trim()) return;
    createPost(text.trim());
    setText('');
  };

  return (
    <div className="card composer">
      <div className="composer-row">
        <Avatar userId={currentUser.id} size="lg" />
        <textarea
          placeholder="What's on your mind?"
          value={text}
          onChange={e => setText(e.target.value)}
          maxLength={MAX}
          onKeyDown={e => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) handleSubmit(); }}
        />
      </div>
      <div className="composer-actions">
        <span className={`char-count ${remaining < 30 ? 'warn' : ''}`}>
          {remaining < 60 ? `${remaining} left` : ''}
        </span>
        <button
          className="btn btn-primary btn-sm"
          onClick={handleSubmit}
          disabled={!text.trim() || text.length > MAX}
        >
          Publish
        </button>
      </div>
    </div>
  );
}
