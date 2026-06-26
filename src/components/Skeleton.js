import React from 'react';

export default function Skeleton({ variant = 'text', width, height, style }) {
  const cls = variant === 'circular' ? 'skeleton skeleton-circular' : 'skeleton';
  const defaultHeight = variant === 'text' ? '1em' : height;
  const defaultWidth = variant === 'circular' ? height : width;

  return (
    <div
      className={cls}
      style={{
        width: defaultWidth || '100%',
        height: defaultHeight,
        ...style,
      }}
    />
  );
}
