import React from 'react';
import ProductCard from './ProductCard';
import { PackageOpen, Sparkles } from 'lucide-react';

export default function ProductGrid({ products = [], isLoading, onOpenDetails, onResetFilters }) {
  if (isLoading) {
    return (
      <div className="product-grid">
        {[1, 2, 3, 4, 5, 6, 7, 8].map(n => (
          <div
            key={n}
            className="product-card"
            style={{ minHeight: '320px', background: '#f8fafc', animation: 'pulseGlow 2s infinite' }}
          >
            <div style={{ width: '100%', aspectRatio: '1', background: '#e2e8f0' }} />
            <div style={{ padding: '14px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{ width: '40%', height: '12px', background: '#e2e8f0', borderRadius: '4px' }} />
              <div style={{ width: '80%', height: '16px', background: '#cbd5e1', borderRadius: '4px' }} />
              <div style={{ width: '60%', height: '20px', background: '#e2e8f0', borderRadius: '4px' }} />
              <div style={{ width: '100%', height: '24px', background: '#cbd5e1', borderRadius: '4px', marginTop: '10px' }} />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div style={{
        textAlign: 'center',
        padding: '60px 20px',
        background: 'white',
        borderRadius: '20px',
        border: '1px solid #e2e8f0',
        margin: '24px 0'
      }}>
        <div style={{
          width: '64px',
          height: '64px',
          borderRadius: '50%',
          background: '#ecfdf5',
          color: '#059669',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 16px'
        }}>
          <PackageOpen size={32} />
        </div>
        <h3 style={{ fontSize: '1.2rem', marginBottom: '8px' }}>No products match your criteria</h3>
        <p style={{ color: '#64748b', fontSize: '0.9rem', maxWidth: '400px', margin: '0 auto 20px' }}>
          Try loosening your search query, material filters, or price range to discover more eco-intelligent products.
        </p>
        {onResetFilters && (
          <button className="btn-primary" onClick={onResetFilters}>
            <Sparkles size={16} />
            <span>Reset All Filters</span>
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="product-grid">
      {products.map(product => (
        <ProductCard
          key={product.id}
          product={product}
          onOpenDetails={onOpenDetails}
        />
      ))}
    </div>
  );
}
