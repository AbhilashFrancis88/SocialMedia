import React from 'react';
import { useApp } from '../context/AppContext';

const icons = { success: '✅', info: 'ℹ️', error: '❌' };

export default function Toast() {
  const { toast } = useApp();
  if (!toast) return null;
  return (
    <div className="toast-wrap">
      <div className={`toast ${toast.type}`}>
        <span>{icons[toast.type] || '✅'}</span>
        {toast.message}
      </div>
    </div>
  );
}
