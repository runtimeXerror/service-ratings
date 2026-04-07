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

const cuisineFilters = ['all', 'north indian', 'south indian', 'chinese-indian', 'italian', 'japanese', 'punjabi', 'hyderabadi', 'awadhi', 'gujarati', 'tibetan', 'vegan', 'continental'];

export default function Restaurants() {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sort, setSort] = useState('default');
  const [query, setQuery] = useState('');
  const [cuisine, setCuisine] = useState('all');
  const [vegOnly, setVegOnly] = useState(false);

  const fetchRestaurants = async (searchQuery = '', sortVal = 'default', cuisineVal = 'all', veg = false) => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (searchQuery) params.set('query', searchQuery);
      if (sortVal !== 'default') params.set('sort', sortVal);
      if (cuisineVal !== 'all') params.set('cuisine', cuisineVal);
      if (veg) params.set('veg', 'true');

      const res = await fetch(`/api/restaurants?${params}`);
      const data = await res.json();
      setRestaurants(data.results || []);
    } catch (err) {
      console.error('Failed to fetch restaurants:', err);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchRestaurants(query, sort, cuisine, vegOnly);
  }, [sort, cuisine, vegOnly]); // eslint-disable-line

  const handleSearch = (val) => {
    setQuery(val);
    fetchRestaurants(val, sort, cuisine, vegOnly);
  };

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
      <PageHeader
        title="Restaurants & Cafes"
        subtitle="Discover top-rated dining spots and hidden culinary gems across India"
        emoji="🍽️"
      />

      {/* Controls */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '16px',
        alignItems: 'center',
        marginBottom: '24px',
      }}>
        <SearchBar
          onSearch={handleSearch}
          placeholder="Search restaurants, cuisines, cities..."
        />
        <SortDropdown
          options={sortOptions}
          value={sort}
          onChange={setSort}
        />
      </div>

      {/* Filters row */}
      <div style={{
        display: 'flex',
        gap: '12px',
        alignItems: 'center',
        marginBottom: '16px',
        flexWrap: 'wrap',
      }}>
        {/* Veg toggle */}
        <button
          onClick={() => setVegOnly(!vegOnly)}
          style={{
            padding: '8px 18px',
            borderRadius: '100px',
            border: '1px solid',
            borderColor: vegOnly ? '#2ecc71' : 'var(--border)',
            background: vegOnly ? 'rgba(46,204,113,0.15)' : 'transparent',
            color: vegOnly ? '#2ecc71' : 'var(--text-secondary)',
            fontSize: '0.82rem',
            fontWeight: 500,
            fontFamily: 'var(--font-body)',
            cursor: 'pointer',
            transition: 'var(--transition)',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
          }}
        >
          🌿 Veg Only
        </button>
      </div>

      {/* Cuisine pills */}
      <div style={{
        display: 'flex',
        gap: '8px',
        marginBottom: '36px',
        flexWrap: 'wrap',
      }}>
        {cuisineFilters.map(c => (
          <button
            key={c}
            onClick={() => setCuisine(c)}
            style={{
              padding: '8px 16px',
              borderRadius: '100px',
              border: '1px solid',
              borderColor: cuisine === c ? 'var(--accent)' : 'var(--border)',
              background: cuisine === c ? 'var(--accent-dim)' : 'transparent',
              color: cuisine === c ? 'var(--accent)' : 'var(--text-secondary)',
              fontSize: '0.78rem',
              fontWeight: 500,
              fontFamily: 'var(--font-body)',
              cursor: 'pointer',
              textTransform: 'capitalize',
              transition: 'var(--transition)',
            }}
          >
            {c === 'all' ? 'All Cuisines' : c}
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
      ) : restaurants.length === 0 ? (
        <div style={{
          textAlign: 'center',
          padding: '80px 20px',
          color: 'var(--text-muted)',
        }}>
          <span style={{ fontSize: '3rem', display: 'block', marginBottom: '16px' }}>🔍</span>
          <p style={{ fontSize: '1.1rem' }}>No restaurants found. Try a different search or filter.</p>
        </div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '24px',
        }}>
          {restaurants.map((rest, i) => (
            <div key={rest.id} className={`fade-up stagger-${(i % 6) + 1}`} style={{ opacity: 0 }}>
              <ServiceCard item={rest} type="restaurant" />
            </div>
          ))}
        </div>
      )}

      {!loading && restaurants.length > 0 && (
        <p style={{
          textAlign: 'center',
          color: 'var(--text-muted)',
          marginTop: '40px',
          fontSize: '0.88rem',
        }}>
          Showing {restaurants.length} results
        </p>
      )}
    </div>
  );
}
