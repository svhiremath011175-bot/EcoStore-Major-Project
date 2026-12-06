import React from 'react';

export default function EcoScoreBadge({ ecoScore, size = 'sm' }) {
  if (!ecoScore) return null;

  const isSmall = size === 'sm';

  return (
    <div
      className="eco-score-pill"
      style={{
        backgroundColor: ecoScore.badgeBg || 'rgba(16, 185, 129, 0.12)',
        border: `1px solid ${ecoScore.borderColor || '#10b981'}`,
        color: ecoScore.color || '#10b981',
        padding: isSmall ? '3px 8px' : '5px 12px'
      }}
      title={`EcoScan Score: ${ecoScore.score}/100 • Grade ${ecoScore.grade} (${ecoScore.label})`}
    >
      <div
        className="eco-grade-circle"
        style={{
          backgroundColor: ecoScore.color || '#10b981',
          width: isSmall ? '18px' : '22px',
          height: isSmall ? '18px' : '22px',
          fontSize: isSmall ? '0.68rem' : '0.8rem'
        }}
      >
        {ecoScore.grade}
      </div>
      <span style={{ fontSize: isSmall ? '0.72rem' : '0.84rem', fontWeight: 700 }}>
        {ecoScore.score}
      </span>
      {!isSmall && (
        <span style={{ fontSize: '0.75rem', fontWeight: 600, opacity: 0.9 }}>
          • {ecoScore.label}
        </span>
      )}
    </div>
  );
}
