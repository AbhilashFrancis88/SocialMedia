import React from 'react';
import { useApp } from '../context/AppContext';

export default function Avatar({ userId, size = '' }) {
  const { getUserById } = useApp();
  const user = getUserById(userId);
  return (
    <div
      className={`avatar ${size}`}
      style={{ background: user.color }}
      title={user.name}
    >
      {user.avatar}
    </div>
  );
}
