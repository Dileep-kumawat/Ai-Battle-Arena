import React from 'react';

export default function UserMessage({ message }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 16, padding: '0 4px' }}>
      <div style={{
        maxWidth: '65%',
        background: 'linear-gradient(135deg, rgba(124,58,237,0.15), rgba(6,182,212,0.1))',
        border: '1px solid rgba(124,58,237,0.25)',
        borderRadius: '18px 18px 4px 18px',
        padding: '12px 18px',
        fontSize: 14.5,
        lineHeight: 1.65,
        color: 'var(--text)',
        fontFamily: 'var(--font-body)',
        position: 'relative',
        backdropFilter: 'blur(8px)',
      }}>
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, height: '50%',
          borderRadius: '18px 18px 0 0',
          background: 'rgba(255,255,255,0.025)',
          pointerEvents: 'none',
        }} />
        {message}
      </div>
    </div>
  );
}