import React, { useState } from 'react';
import StarRating from './StarRating';

const cardStyle = {
  background: 'var(--bg-card)',
  borderRadius: 'var(--radius-lg)',
  overflow: 'hidden',
  border: '1px solid var(--border)',
  transition: 'var(--transition)',
  cursor: 'pointer',
  position: 'relative',
};

export default function ServiceCard({ item, type }) {
  const [hovered, setHovered] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);

  const getImage = () => {
    if (type === 'movie') return item.poster;
    return item.image;
  };

  const getSubtitle = () => {
    if (type === 'hotel') return item.location;
    if (type === 'restaurant') return `${item.cuisine} • ${item.location}`;
    if (type === 'movie') return item.releaseDate ? new Date(item.releaseDate).getFullYear() : '';
    return '';
  };

  const getPrice = () => {
    if (type === 'hotel') return `₹${item.price?.toLocaleString()}/night`;
    if (type === 'restaurant') return `₹${item.price} for two`;
    if (type === 'movie') return item.runtime ? `${item.runtime} min` : '';
    return '';
  };

  const getBadge = () => {
    if (type === 'hotel') return item.category;
    if (type === 'restaurant' && item.veg) return '🌿 Veg';
    if (type === 'movie' && item.language) return item.language.toUpperCase();
    return null;
  };

  const rating = type === 'movie' ? item.rating : item.rating * 2; // normalize to /10

  return (
    <div
      style={{
        ...cardStyle,
        transform: hovered ? 'translateY(-6px)' : 'translateY(0)',
        boxShadow: hovered ? 'var(--shadow-hover)' : 'var(--shadow-card)',
        borderColor: hovered ? 'var(--border-light)' : 'var(--border)',
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image */}
      <div style={{
        position: 'relative',
        height: type === 'movie' ? '320px' : '200px',
        overflow: 'hidden',
        background: 'var(--bg-secondary)',
      }}>
        {!imgLoaded && (
          <div className="skeleton" style={{ position: 'absolute', inset: 0 }} />
        )}
        {getImage() && (
          <img
            src={getImage()}
            alt={item.name || item.title}
            onLoad={() => setImgLoaded(true)}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transition: 'transform 0.5s ease',
              transform: hovered ? 'scale(1.06)' : 'scale(1)',
              opacity: imgLoaded ? 1 : 0,
            }}
          />
        )}
        {/* Gradient overlay */}
        <div style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '60%',
          background: 'linear-gradient(transparent, rgba(0,0,0,0.7))',
        }} />
        {/* Badge */}
        {getBadge() && (
          <span style={{
            position: 'absolute',
            top: '12px',
            right: '12px',
            background: 'rgba(0,0,0,0.7)',
            backdropFilter: 'blur(8px)',
            color: 'var(--text-primary)',
            padding: '4px 12px',
            borderRadius: '100px',
            fontSize: '0.75rem',
            fontWeight: 600,
            letterSpacing: '0.03em',
            border: '1px solid rgba(255,255,255,0.1)',
          }}>
            {getBadge()}
          </span>
        )}
        {/* Rating pill on image */}
        <div style={{
          position: 'absolute',
          bottom: '12px',
          left: '12px',
          background: 'rgba(0,0,0,0.7)',
          backdropFilter: 'blur(8px)',
          padding: '6px 12px',
          borderRadius: '100px',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          border: '1px solid rgba(255,255,255,0.1)',
        }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="var(--accent)" stroke="none">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
          </svg>
          <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>
            {(rating / 2).toFixed(1)}
          </span>
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: '18px 20px 22px' }}>
        <h3 style={{
          fontFamily: 'var(--font-display)',
          fontSize: '1.15rem',
          fontWeight: 600,
          marginBottom: '6px',
          lineHeight: 1.3,
          whiteSpace: 'nowrap',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
        }}>
          {item.name || item.title}
        </h3>

        <p style={{
          color: 'var(--text-secondary)',
          fontSize: '0.82rem',
          marginBottom: '12px',
        }}>
          {getSubtitle()}
        </p>

        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
          <StarRating rating={rating} size={14} />
          <span style={{
            color: 'var(--accent)',
            fontSize: '0.88rem',
            fontWeight: 600,
          }}>
            {getPrice()}
          </span>
        </div>

        {item.description && (
          <p style={{
            color: 'var(--text-muted)',
            fontSize: '0.8rem',
            marginTop: '12px',
            lineHeight: 1.5,
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}>
            {item.description || item.overview}
          </p>
        )}

        {/* Amenities/tags */}
        {item.amenities && (
          <div style={{
            display: 'flex',
            gap: '6px',
            marginTop: '12px',
            flexWrap: 'wrap',
          }}>
            {item.amenities.slice(0, 3).map(a => (
              <span key={a} style={{
                padding: '3px 10px',
                borderRadius: '100px',
                background: 'var(--bg-accent)',
                color: 'var(--text-secondary)',
                fontSize: '0.72rem',
                border: '1px solid var(--border)',
              }}>
                {a}
              </span>
            ))}
          </div>
        )}

        {type === 'movie' && item.voteCount > 0 && (
          <span style={{
            display: 'inline-block',
            marginTop: '10px',
            color: 'var(--text-muted)',
            fontSize: '0.75rem',
          }}>
            {item.voteCount.toLocaleString()} votes
          </span>
        )}
      </div>
    </div>
  );
}
