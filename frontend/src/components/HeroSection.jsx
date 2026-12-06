import React from 'react';
import { ArrowRight, Leaf, Sparkles, ShieldCheck, Zap } from 'lucide-react';

export default function HeroSection({ onStartShopping, onExploreEco }) {
  return (
    <section className="hero-banner">
      <div className="hero-content">
        <div className="speed-badge">
          <Zap size={15} color="#34d399" />
          <span>Quick Commerce Environmental Intelligence</span>
        </div>

        <h1 className="hero-title">
          Shop Smarter.<br />
          Shop Greener.
        </h1>

        <p className="hero-subtitle">
          Discover the carbon impact of every product before you buy. Real-time mathematical Eco-Tax and carbon footprint calculations on every packaging unit.
        </p>

        <div className="hero-actions">
          <button className="btn-primary" onClick={onStartShopping}>
            <span>Start Shopping</span>
            <ArrowRight size={18} />
          </button>

          <button className="btn-secondary" onClick={onExploreEco}>
            <Leaf size={18} color="#34d399" />
            <span>Explore Eco Products</span>
          </button>
        </div>

        {/* Live environmental verification tags */}
        <div style={{
          marginTop: '28px',
          display: 'flex',
          flexWrap: 'wrap',
          gap: '16px',
          paddingTop: '20px',
          borderTop: '1px solid rgba(255, 255, 255, 0.15)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem', color: '#a7f3d0' }}>
            <ShieldCheck size={16} color="#34d399" />
            <span>Dynamic Material Registry</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem', color: '#a7f3d0' }}>
            <Sparkles size={16} color="#34d399" />
            <span>PCR Recyclability Credits</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem', color: '#a7f3d0' }}>
            <Leaf size={16} color="#34d399" />
            <span>Zero 50% Thresholds (Pure Math)</span>
          </div>
        </div>
      </div>
    </section>
  );
}
