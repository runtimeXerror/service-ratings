import React from 'react';
import { Link } from 'react-router-dom';

const categories = [
  {
    title: 'Hotels',
    desc: 'Find the perfect stay — from budget hostels to luxury resorts',
    emoji: '🏨',
    path: '/hotels',
    gradient: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
    accent: '#4a9eff',
  },
  {
    title: 'Restaurants',
    desc: 'Discover top-rated dining spots and hidden culinary gems',
    emoji: '🍽️',
    path: '/restaurants',
    gradient: 'linear-gradient(135deg, #1a2e1a 0%, #162e21 100%)',
    accent: '#4aff9e',
  },
  {
    title: 'Movies',
    desc: 'Browse ratings, reviews, and discover your next favorite film',
    emoji: '🎬',
    path: '/movies',
    gradient: 'linear-gradient(135deg, #2e1a1a 0%, #2e1621 100%)',
    accent: '#ff4a6a',
  },
];

const stats = [
  { value: '10K+', label: 'Reviews' },
  { value: '500+', label: 'Listings' },
  { value: '50K+', label: 'Users' },
  { value: '4.8', label: 'Avg Rating' },
];

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '0 24px',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Background glow */}
        <div style={{
          position: 'absolute',
          top: '-20%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '800px',
          height: '800px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(232,197,71,0.06) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />

        <div className="fade-up" style={{ opacity: 0 }}>
          <span style={{
            display: 'inline-block',
            padding: '8px 20px',
            borderRadius: '100px',
            background: 'var(--accent-dim)',
            color: 'var(--accent)',
            fontSize: '0.82rem',
            fontWeight: 600,
            marginBottom: '28px',
            border: '1px solid rgba(232,197,71,0.2)',
            letterSpacing: '0.05em',
          }}>
            ✦ YOUR TRUSTED REVIEW PLATFORM
          </span>
        </div>

        <h1 className="fade-up stagger-1" style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(2.5rem, 7vw, 5rem)',
          fontWeight: 800,
          lineHeight: 1.05,
          letterSpacing: '-0.03em',
          maxWidth: '800px',
          marginBottom: '24px',
          opacity: 0,
        }}>
          Discover. Review.{' '}
          <span style={{
            color: 'var(--accent)',
            fontStyle: 'italic',
          }}>Decide.</span>
        </h1>

        <p className="fade-up stagger-2" style={{
          color: 'var(--text-secondary)',
          fontSize: 'clamp(1rem, 2.5vw, 1.2rem)',
          maxWidth: '560px',
          lineHeight: 1.7,
          marginBottom: '40px',
          opacity: 0,
        }}>
          Ratings and reviews for hotels, restaurants, and movies — all in one place. Make informed decisions, every time.
        </p>

        <div className="fade-up stagger-3" style={{
          display: 'flex',
          gap: '14px',
          flexWrap: 'wrap',
          justifyContent: 'center',
          opacity: 0,
        }}>
          <Link to="/hotels" style={{
            padding: '15px 36px',
            borderRadius: 'var(--radius-xl)',
            background: 'var(--accent)',
            color: '#0a0a0a',
            fontWeight: 600,
            fontSize: '0.95rem',
            transition: 'var(--transition)',
          }}>
            Start Exploring
          </Link>
          <Link to="/movies" style={{
            padding: '15px 36px',
            borderRadius: 'var(--radius-xl)',
            background: 'transparent',
            color: 'var(--text-primary)',
            fontWeight: 500,
            fontSize: '0.95rem',
            border: '1px solid var(--border-light)',
            transition: 'var(--transition)',
          }}>
            Browse Movies
          </Link>
        </div>

        {/* Stats */}
        <div className="fade-up stagger-4" style={{
          display: 'flex',
          gap: '40px',
          marginTop: '72px',
          flexWrap: 'wrap',
          justifyContent: 'center',
          opacity: 0,
        }}>
          {stats.map(s => (
            <div key={s.label} style={{ textAlign: 'center' }}>
              <div style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.8rem',
                fontWeight: 700,
                color: 'var(--accent)',
              }}>
                {s.value}
              </div>
              <div style={{
                color: 'var(--text-muted)',
                fontSize: '0.82rem',
                marginTop: '4px',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
              }}>
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Category Cards */}
      <section style={{
        padding: '40px 24px 100px',
        maxWidth: '1200px',
        margin: '0 auto',
      }}>
        <h2 className="fade-up" style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(1.5rem, 4vw, 2.2rem)',
          fontWeight: 700,
          textAlign: 'center',
          marginBottom: '48px',
          opacity: 0,
        }}>
          What are you looking for?
        </h2>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '24px',
        }}>
          {categories.map((cat, i) => (
            <Link
              key={cat.path}
              to={cat.path}
              className={`fade-up stagger-${i + 1}`}
              style={{
                background: cat.gradient,
                borderRadius: 'var(--radius-lg)',
                padding: '40px 32px',
                border: '1px solid var(--border)',
                transition: 'var(--transition)',
                position: 'relative',
                overflow: 'hidden',
                opacity: 0,
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.borderColor = cat.accent + '40';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.borderColor = 'var(--border)';
              }}
            >
              <span style={{ fontSize: '2.5rem', display: 'block', marginBottom: '16px' }}>{cat.emoji}</span>
              <h3 style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.5rem',
                fontWeight: 700,
                marginBottom: '8px',
              }}>
                {cat.title}
              </h3>
              <p style={{
                color: 'var(--text-secondary)',
                fontSize: '0.92rem',
                lineHeight: 1.6,
                marginBottom: '20px',
              }}>
                {cat.desc}
              </p>
              <span style={{
                color: cat.accent,
                fontSize: '0.88rem',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
              }}>
                Explore {cat.title}
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                  stroke={cat.accent} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
                </svg>
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
