import React, { useState, useEffect } from 'react';
import PageHeader from '../components/PageHeader';
import SearchBar from '../components/SearchBar';
import SortDropdown from '../components/SortDropdown';
import ServiceCard from '../components/ServiceCard';

const sortOptions = [
  { value: 'default', label: 'Popular' },
  { value: 'rating_desc', label: 'Rating: High → Low' },
  { value: 'rating_asc', label: 'Rating: Low → High' },
  { value: 'runtime_desc', label: 'Longest First' },
  { value: 'runtime_asc', label: 'Shortest First' },
  { value: 'newest', label: 'Newest First' },
];

export default function Movies() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sort, setSort] = useState('default');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [error, setError] = useState('');

  const fetchMovies = async (searchQuery = '', sortVal = 'default', pg = 1) => {
    setLoading(true);
    setError('');
    try {
      const params = new URLSearchParams();
      if (searchQuery) params.set('query', searchQuery);
      if (sortVal !== 'default') params.set('sort', sortVal);
      params.set('page', pg);

      const res = await fetch(`/api/movies?${params}`);
      const data = await res.json();

      if (data.error) {
        setError(data.error);
        setMovies([]);
      } else {
        setMovies(data.results || []);
        setTotalPages(Math.min(data.total_pages || 1, 20));
      }
    } catch (err) {
      setError('Failed to connect to movie API');
      console.error('Failed to fetch movies:', err);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchMovies(query, sort, page);
  }, [sort, page]); // eslint-disable-line

  const handleSearch = (val) => {
    setQuery(val);
    setPage(1);
    fetchMovies(val, sort, 1);
  };

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
      <PageHeader
        title="Movies"
        subtitle="Browse ratings, discover films, and find your next binge — powered by TMDB"
        emoji="🎬"
      />

      {/* Controls */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '16px',
        alignItems: 'center',
        marginBottom: '36px',
      }}>
        <SearchBar
          onSearch={handleSearch}
          placeholder="Search movies by title..."
        />
        <SortDropdown
          options={sortOptions}
          value={sort}
          onChange={setSort}
        />
      </div>

      {/* Error state */}
      {error && (
        <div style={{
          background: 'rgba(231,76,60,0.1)',
          border: '1px solid rgba(231,76,60,0.3)',
          borderRadius: 'var(--radius-md)',
          padding: '20px 24px',
          marginBottom: '32px',
          color: '#e74c3c',
          fontSize: '0.92rem',
          lineHeight: 1.6,
        }}>
          <strong>API Error:</strong> {error}
          <br />
          <span style={{ color: 'var(--text-muted)', fontSize: '0.84rem' }}>
            Make sure you've set the TMDB_API_KEY environment variable. Get a free key at themoviedb.org
          </span>
        </div>
      )}

      {/* Results */}
      {loading ? (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
          gap: '24px',
        }}>
          {[1,2,3,4,5,6,7,8].map(i => (
            <div key={i} className="skeleton" style={{ height: '440px', borderRadius: 'var(--radius-lg)' }} />
          ))}
        </div>
      ) : movies.length === 0 && !error ? (
        <div style={{
          textAlign: 'center',
          padding: '80px 20px',
          color: 'var(--text-muted)',
        }}>
          <span style={{ fontSize: '3rem', display: 'block', marginBottom: '16px' }}>🎥</span>
          <p style={{ fontSize: '1.1rem' }}>No movies found. Try a different search term.</p>
        </div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
          gap: '24px',
        }}>
          {movies.map((movie, i) => (
            <div key={movie.id} className={`fade-up stagger-${(i % 6) + 1}`} style={{ opacity: 0 }}>
              <ServiceCard item={movie} type="movie" />
            </div>
          ))}
        </div>
      )}

      {/* Pagination */}
      {!loading && totalPages > 1 && (
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '12px',
          marginTop: '48px',
        }}>
          <button
            onClick={() => setPage(p => Math.max(1, p - 1))}
            disabled={page <= 1}
            style={{
              padding: '10px 22px',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--border)',
              background: 'var(--bg-card)',
              color: page <= 1 ? 'var(--text-muted)' : 'var(--text-primary)',
              fontSize: '0.88rem',
              fontFamily: 'var(--font-body)',
              cursor: page <= 1 ? 'not-allowed' : 'pointer',
              transition: 'var(--transition)',
              opacity: page <= 1 ? 0.5 : 1,
            }}
          >
            ← Prev
          </button>

          <span style={{
            padding: '10px 20px',
            borderRadius: 'var(--radius-md)',
            background: 'var(--accent-dim)',
            color: 'var(--accent)',
            fontSize: '0.88rem',
            fontWeight: 600,
          }}>
            {page} / {totalPages}
          </span>

          <button
            onClick={() => setPage(p => Math.min(totalPages, p + 1))}
            disabled={page >= totalPages}
            style={{
              padding: '10px 22px',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--border)',
              background: 'var(--bg-card)',
              color: page >= totalPages ? 'var(--text-muted)' : 'var(--text-primary)',
              fontSize: '0.88rem',
              fontFamily: 'var(--font-body)',
              cursor: page >= totalPages ? 'not-allowed' : 'pointer',
              transition: 'var(--transition)',
              opacity: page >= totalPages ? 0.5 : 1,
            }}
          >
            Next →
          </button>
        </div>
      )}
    </div>
  );
}
