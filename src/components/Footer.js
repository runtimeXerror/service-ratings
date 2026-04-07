import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer style={{
      borderTop: '1px solid var(--border)',
      padding: '48px 32px 32px',
      marginTop: '80px',
      background: 'var(--bg-secondary)',
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '40px',
      }}>
        <div>
          <h3 style={{
            fontFamily: 'var(--font-display)',
            fontSize: '1.4rem',
            marginBottom: '12px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
          }}>
            <span style={{
              width: '8px', height: '8px', borderRadius: '50%',
              background: 'var(--accent)', display: 'inline-block',
            }} />
            RateIt
          </h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6 }}>
            Discover and rate the best hotels, restaurants, and movies. Your trusted review platform.
          </p>
        </div>
        <div>
          <h4 style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)', marginBottom: '16px' }}>Explore</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {[['/', 'Home'], ['/hotels', 'Hotels'], ['/restaurants', 'Restaurants'], ['/movies', 'Movies']].map(([path, label]) => (
              <Link key={path} to={path} style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', transition: 'var(--transition)' }}
                onMouseEnter={e => e.target.style.color = 'var(--accent)'}
                onMouseLeave={e => e.target.style.color = 'var(--text-secondary)'}>
                {label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h4 style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)', marginBottom: '16px' }}>Built With</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            <span>React.js</span>
            <span>Node.js / Vercel</span>
            <span>TMDB API</span>
            <span>REST APIs</span>
          </div>
        </div>
      </div>
      <div style={{
        maxWidth: '1200px',
        margin: '40px auto 0',
        paddingTop: '24px',
        borderTop: '1px solid var(--border)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '12px',
        fontSize: '0.82rem',
        color: 'var(--text-muted)',
      }}>
        <span>&copy; {new Date().getFullYear()} RateIt. Built by Vishal.</span>
        <span>Powered by TMDB for movie data</span>
      </div>
    </footer>
  );
}
