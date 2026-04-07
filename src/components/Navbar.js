import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const styles = {
  nav: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
    padding: '0 32px',
    height: '72px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    transition: 'var(--transition)',
  },
  logo: {
    fontFamily: 'var(--font-display)',
    fontSize: '1.6rem',
    fontWeight: 700,
    letterSpacing: '-0.02em',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  dot: {
    width: '8px',
    height: '8px',
    borderRadius: '50%',
    background: 'var(--accent)',
    display: 'inline-block',
  },
  links: {
    display: 'flex',
    gap: '8px',
    alignItems: 'center',
  },
  link: {
    padding: '8px 18px',
    borderRadius: '100px',
    fontSize: '0.9rem',
    fontWeight: 500,
    transition: 'var(--transition)',
    color: 'var(--text-secondary)',
    border: 'none',
    background: 'none',
    cursor: 'pointer',
  },
  activeLink: {
    background: 'var(--accent-dim)',
    color: 'var(--accent)',
  },
  hamburger: {
    display: 'none',
    flexDirection: 'column',
    gap: '5px',
    cursor: 'pointer',
    background: 'none',
    border: 'none',
    padding: '8px',
    zIndex: 1001,
  },
  bar: {
    width: '24px',
    height: '2px',
    background: 'var(--text-primary)',
    borderRadius: '2px',
    transition: 'var(--transition)',
  },
  mobileMenu: {
    position: 'fixed',
    top: 0,
    right: 0,
    width: '280px',
    height: '100vh',
    background: 'var(--bg-secondary)',
    padding: '100px 32px 32px',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    zIndex: 999,
    transition: 'transform 0.35s cubic-bezier(0.4, 0, 0.2, 1)',
    borderLeft: '1px solid var(--border)',
  },
  overlay: {
    position: 'fixed',
    inset: 0,
    background: 'rgba(0,0,0,0.6)',
    zIndex: 998,
  },
};

const navLinks = [
  { path: '/', label: 'Home' },
  { path: '/hotels', label: 'Hotels' },
  { path: '/restaurants', label: 'Restaurants' },
  { path: '/movies', label: 'Movies' },
];

export default function Navbar() {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  return (
    <>
      <nav style={{
        ...styles.nav,
        background: scrolled ? 'rgba(10,10,10,0.92)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
      }}>
        <Link to="/" style={styles.logo}>
          <span style={styles.dot} />
          RateIt
        </Link>

        <div style={styles.links} className="nav-desktop">
          {navLinks.map(l => (
            <Link
              key={l.path}
              to={l.path}
              style={{
                ...styles.link,
                ...(location.pathname === l.path ? styles.activeLink : {}),
              }}
              onMouseEnter={e => {
                if (location.pathname !== l.path) {
                  e.target.style.color = 'var(--text-primary)';
                  e.target.style.background = 'var(--bg-card)';
                }
              }}
              onMouseLeave={e => {
                if (location.pathname !== l.path) {
                  e.target.style.color = 'var(--text-secondary)';
                  e.target.style.background = 'none';
                }
              }}
            >
              {l.label}
            </Link>
          ))}
        </div>

        <button
          style={styles.hamburger}
          className="nav-hamburger"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Menu"
        >
          <span style={{
            ...styles.bar,
            transform: mobileOpen ? 'rotate(45deg) translate(5px, 5px)' : 'none',
          }} />
          <span style={{
            ...styles.bar,
            opacity: mobileOpen ? 0 : 1,
          }} />
          <span style={{
            ...styles.bar,
            transform: mobileOpen ? 'rotate(-45deg) translate(5px, -5px)' : 'none',
          }} />
        </button>
      </nav>

      {mobileOpen && <div style={styles.overlay} onClick={() => setMobileOpen(false)} />}
      <div
        style={{
          ...styles.mobileMenu,
          transform: mobileOpen ? 'translateX(0)' : 'translateX(100%)',
        }}
        className="nav-mobile-menu"
      >
        {navLinks.map(l => (
          <Link
            key={l.path}
            to={l.path}
            style={{
              ...styles.link,
              fontSize: '1.1rem',
              padding: '14px 20px',
              ...(location.pathname === l.path ? styles.activeLink : {}),
            }}
          >
            {l.label}
          </Link>
        ))}
      </div>

      <style>{`
        @media (max-width: 768px) {
          .nav-desktop { display: none !important; }
          .nav-hamburger { display: flex !important; }
        }
      `}</style>
    </>
  );
}
