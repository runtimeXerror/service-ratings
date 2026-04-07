import React from 'react';

export default function PageHeader({ title, subtitle, emoji }) {
  return (
    <div style={{
      paddingTop: '120px',
      paddingBottom: '32px',
      textAlign: 'center',
    }}>
      <span style={{ fontSize: '2.5rem', display: 'block', marginBottom: '12px' }}>{emoji}</span>
      <h1 style={{
        fontFamily: 'var(--font-display)',
        fontSize: 'clamp(2rem, 5vw, 3rem)',
        fontWeight: 700,
        marginBottom: '10px',
        letterSpacing: '-0.02em',
      }}>
        {title}
      </h1>
      <p style={{
        color: 'var(--text-secondary)',
        fontSize: '1.05rem',
        maxWidth: '500px',
        margin: '0 auto',
        lineHeight: 1.6,
      }}>
        {subtitle}
      </p>
    </div>
  );
}
