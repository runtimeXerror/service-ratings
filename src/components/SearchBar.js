import React, { useState } from 'react';

export default function SearchBar({ onSearch, placeholder = "Search..." }) {
  const [value, setValue] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(value);
  };

  return (
    <form onSubmit={handleSubmit} style={{
      display: 'flex',
      gap: '10px',
      maxWidth: '560px',
      width: '100%',
    }}>
      <div style={{
        flex: 1,
        position: 'relative',
      }}>
        <svg
          width="18" height="18" viewBox="0 0 24 24"
          fill="none" stroke="var(--text-muted)" strokeWidth="2"
          strokeLinecap="round" strokeLinejoin="round"
          style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)' }}
        >
          <circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" />
        </svg>
        <input
          type="text"
          value={value}
          onChange={e => setValue(e.target.value)}
          placeholder={placeholder}
          style={{
            width: '100%',
            padding: '14px 16px 14px 46px',
            borderRadius: 'var(--radius-xl)',
            border: '1px solid var(--border)',
            background: 'var(--bg-card)',
            color: 'var(--text-primary)',
            fontSize: '0.95rem',
            fontFamily: 'var(--font-body)',
            outline: 'none',
            transition: 'var(--transition)',
          }}
          onFocus={e => e.target.style.borderColor = 'var(--accent)'}
          onBlur={e => e.target.style.borderColor = 'var(--border)'}
        />
      </div>
      <button
        type="submit"
        style={{
          padding: '14px 28px',
          borderRadius: 'var(--radius-xl)',
          border: 'none',
          background: 'var(--accent)',
          color: '#0a0a0a',
          fontSize: '0.9rem',
          fontWeight: 600,
          fontFamily: 'var(--font-body)',
          cursor: 'pointer',
          transition: 'var(--transition)',
          whiteSpace: 'nowrap',
        }}
        onMouseEnter={e => e.target.style.background = 'var(--accent-hover)'}
        onMouseLeave={e => e.target.style.background = 'var(--accent)'}
      >
        Search
      </button>
    </form>
  );
}
