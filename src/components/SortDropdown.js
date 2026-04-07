import React, { useState, useRef, useEffect } from 'react';

export default function SortDropdown({ options, value, onChange, label = "Sort by" }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handleClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const current = options.find(o => o.value === value);

  return (
    <div ref={ref} style={{ position: 'relative', minWidth: '180px' }}>
      <button
        onClick={() => setOpen(!open)}
        style={{
          width: '100%',
          padding: '12px 16px',
          borderRadius: 'var(--radius-md)',
          border: '1px solid var(--border)',
          background: 'var(--bg-card)',
          color: 'var(--text-primary)',
          fontSize: '0.88rem',
          fontFamily: 'var(--font-body)',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '8px',
          transition: 'var(--transition)',
        }}
      >
        <span style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>{label}:</span>
        <span style={{ fontWeight: 500 }}>{current?.label || 'Default'}</span>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)"
          strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
          style={{ transition: 'var(--transition)', transform: open ? 'rotate(180deg)' : 'none' }}>
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>

      {open && (
        <div style={{
          position: 'absolute',
          top: 'calc(100% + 6px)',
          left: 0,
          right: 0,
          background: 'var(--bg-card)',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius-md)',
          boxShadow: 'var(--shadow-hover)',
          zIndex: 100,
          overflow: 'hidden',
          animation: 'fadeIn 0.15s ease',
        }}>
          {options.map(opt => (
            <button
              key={opt.value}
              onClick={() => { onChange(opt.value); setOpen(false); }}
              style={{
                width: '100%',
                padding: '10px 16px',
                border: 'none',
                background: value === opt.value ? 'var(--accent-dim)' : 'transparent',
                color: value === opt.value ? 'var(--accent)' : 'var(--text-secondary)',
                fontSize: '0.88rem',
                fontFamily: 'var(--font-body)',
                cursor: 'pointer',
                textAlign: 'left',
                transition: 'var(--transition)',
              }}
              onMouseEnter={e => {
                if (value !== opt.value) e.target.style.background = 'var(--bg-card-hover)';
              }}
              onMouseLeave={e => {
                if (value !== opt.value) e.target.style.background = 'transparent';
              }}
            >
              {opt.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
