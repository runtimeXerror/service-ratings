import React, { useState, useEffect } from 'react';
import PageHeader from '../components/PageHeader';
import SearchBar from '../components/SearchBar';
import SortDropdown from '../components/SortDropdown';
import ServiceCard from '../components/ServiceCard';

const sortOptions = [
  { value: 'default', label: 'Default' },
  { value: 'rating_desc', label: 'Rating: High → Low' },
  { value: 'rating_asc', label: 'Rating: Low → High' },
  { value: 'price_desc', label: 'Price: High → Low' },
  { value: 'price_asc', label: 'Price: Low → High' },
  { value: 'reviews', label: 'Most Reviewed' },
];

const categoryFilters = ['all', 'luxury', 'budget', 'mid-range', 'heritage', 'resort', 'eco', 'business'];

export default function Hotels() {
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sort, setSort] = useState('default');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');

  const fetchHotels = async (searchQuery = '', sortVal = 'default', cat = 'all') => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (searchQuery) params.set('query', searchQuery);
      if (sortVal !== 'default') params.set('sort', sortVal);
      if (cat !== 'all') params.set('category', cat);

      const res = await fetch(`/api/hotels?${params}`);
      const data = await res.json();
      setHotels(data.results || []);
    } catch (err) {
      console.error('Failed to fetch hotels:', err);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchHotels(query, sort, category);
  }, [sort, category]); // eslint-disable-line

  const handleSearch = (val) => {
    setQuery(val);
    fetchHotels(val, sort, category);
  };

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
      <PageHeader
        title="Hotels & Stays"
        subtitle="Find your perfect accommodation — from cozy hostels to luxury palaces"
        emoji="🏨"
      />

      {/* Controls */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '16px',
        alignItems: 'center',
        marginBottom: '32px',
      }}>
        <SearchBar
          onSearch={handleSearch}
          placeholder="Search hotels, cities, categories..."
        />
        <SortDropdown
          options={sortOptions}
          value={sort}
          onChange={setSort}
        />
      </div>

      {/* Category pills */}
      <div style={{
        display: 'flex',
        gap: '8px',
        marginBottom: '36px',
        flexWrap: 'wrap',
      }}>
        {categoryFilters.map(c => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            style={{
              padding: '8px 18px',
              borderRadius: '100px',
              border: '1px solid',
              borderColor: category === c ? 'var(--accent)' : 'var(--border)',
              background: category === c ? 'var(--accent-dim)' : 'transparent',
              color: category === c ? 'var(--accent)' : 'var(--text-secondary)',
              fontSize: '0.82rem',
              fontWeight: 500,
              fontFamily: 'var(--font-body)',
              cursor: 'pointer',
              textTransform: 'capitalize',
              transition: 'var(--transition)',
            }}
          >
            {c === 'all' ? 'All Categories' : c}
          </button>
        ))}
      </div>

      {/* Results */}
      {loading ? (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '24px',
        }}>
          {[1,2,3,4,5,6].map(i => (
            <div key={i} className="skeleton" style={{ height: '360px', borderRadius: 'var(--radius-lg)' }} />
          ))}
        </div>
      ) : hotels.length === 0 ? (
        <div style={{
          textAlign: 'center',
          padding: '80px 20px',
          color: 'var(--text-muted)',
        }}>
          <span style={{ fontSize: '3rem', display: 'block', marginBottom: '16px' }}>🔍</span>
          <p style={{ fontSize: '1.1rem' }}>No hotels found. Try a different search.</p>
        </div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '24px',
        }}>
          {hotels.map((hotel, i) => (
            <div key={hotel.id} className={`fade-up stagger-${(i % 6) + 1}`} style={{ opacity: 0 }}>
              <ServiceCard item={hotel} type="hotel" />
            </div>
          ))}
        </div>
      )}

      {!loading && hotels.length > 0 && (
        <p style={{
          textAlign: 'center',
          color: 'var(--text-muted)',
          marginTop: '40px',
          fontSize: '0.88rem',
        }}>
          Showing {hotels.length} results
        </p>
      )}
    </div>
  );
}
