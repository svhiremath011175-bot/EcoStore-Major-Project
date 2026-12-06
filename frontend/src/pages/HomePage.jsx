import React, { useState, useEffect } from 'react';
import HeroSection from '../components/HeroSection';
import QuickInfoCards from '../components/QuickInfoCards';
import CategoryBar from '../components/CategoryBar';
import ProductGrid from '../components/ProductGrid';
import { api } from '../services/api';
import { Sparkles, ArrowRight, ShieldCheck, Leaf, Flame, Award, TestTube2 } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function HomePage({ setActivePage, onOpenDetails, setSelectedCategoryFilter }) {
  const [products, setProducts] = useState([]);
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isLoading, setIsLoading] = useState(true);
  const { loadVerifiedTestCart } = useCart();

  useEffect(() => {
    async function loadData() {
      setIsLoading(true);
      const res = await api.getProducts();
      if (res && res.products) {
        setProducts(res.products);
        setFeaturedProducts(res.products.filter(p => p.featured || p.pcrRatio >= 0.5));
      }
      setIsLoading(false);
    }
    loadData();
  }, []);

  const handleSelectCategory = (catId) => {
    setSelectedCategory(catId);
    if (setSelectedCategoryFilter) {
      setSelectedCategoryFilter(catId);
    }
    setActivePage('catalog');
  };

  // Demo verification products & top featured items (P001, P002, P003, P004, P051, P052)
  const verificationProducts = products.filter(p => ['P001', 'P002', 'P003', 'P004', 'P051', 'P052'].includes(p.id));

  return (
    <div className="container" style={{ paddingTop: '8px' }}>
      {/* Hero Banner */}
      <HeroSection
        onStartShopping={() => setActivePage('catalog')}
        onExploreEco={() => {
          if (setSelectedCategoryFilter) setSelectedCategoryFilter('Sustainable Products');
          setActivePage('catalog');
        }}
      />

      {/* Quick 4 Feature Cards */}
      <QuickInfoCards />

      {/* Categories Bar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '36px', marginBottom: '8px' }}>
        <h2 style={{ fontSize: '1.25rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Sparkles size={20} color="#059669" /> Explore Categories
        </h2>
        <button
          onClick={() => setActivePage('catalog')}
          style={{ background: 'none', border: 'none', color: '#059669', fontWeight: 700, fontSize: '0.88rem', display: 'flex', alignItems: 'center', gap: '4px', cursor: 'pointer' }}
        >
          View All <ArrowRight size={14} />
        </button>
      </div>
      <CategoryBar
        selectedCategory={selectedCategory}
        onSelectCategory={handleSelectCategory}
      />

      {/* Verified Test Products Section */}
      <section style={{
        marginTop: '36px',
        padding: '24px',
        borderRadius: '24px',
        background: 'linear-gradient(135deg, #f0fdf4, #ecfdf5)',
        border: '1px solid #a7f3d0',
        position: 'relative'
      }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '16px', marginBottom: '16px' }}>
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: '#059669', color: 'white', padding: '3px 10px', borderRadius: '999px', fontSize: '0.72rem', fontWeight: 800, textTransform: 'uppercase', marginBottom: '6px' }}>
              <TestTube2 size={13} /> Project Specification Showcase
            </div>
            <h3 style={{ fontSize: '1.3rem', color: '#064e3b' }}>
              Dynamic Calculation Verification Products
            </h3>
            <p style={{ color: '#047857', fontSize: '0.84rem' }}>
              Tested against exact formulas for PET (₹0.79), HDPE (₹1.66), PVC (₹2.70), and PS (₹1.63).
            </p>
          </div>

          <button
            className="btn-primary"
            onClick={loadVerifiedTestCart}
            style={{ fontSize: '0.88rem', padding: '10px 18px' }}
          >
            <span>🧪 Load 4-Item Test Cart (₹691.78)</span>
          </button>
        </div>

        <ProductGrid
          products={verificationProducts}
          isLoading={isLoading}
          onOpenDetails={onOpenDetails}
        />
      </section>

      {/* Sustainable High-PCR Products Shelf */}
      <section style={{ marginTop: '48px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
          <div>
            <h3 style={{ fontSize: '1.3rem', display: 'flex', alignItems: 'center', gap: '8px', color: '#0f172a' }}>
              <Leaf size={22} color="#10b981" /> High-Recyclability & Low-Impact Picks
            </h3>
            <p style={{ color: '#64748b', fontSize: '0.84rem' }}>
              Items with high post-consumer recycled plastic and Grade A/B EcoScan scores
            </p>
          </div>
          <button
            onClick={() => setActivePage('catalog')}
            style={{ background: 'none', border: 'none', color: '#059669', fontWeight: 700, fontSize: '0.88rem', display: 'flex', alignItems: 'center', gap: '4px', cursor: 'pointer' }}
          >
            See More <ArrowRight size={14} />
          </button>
        </div>

        <ProductGrid
          products={featuredProducts.slice(0, 5)}
          isLoading={isLoading}
          onOpenDetails={onOpenDetails}
        />
      </section>

      {/* Fresh Dairy Staples (Nandini & Amul) Shelf */}
      <section style={{ marginTop: '48px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
          <div>
            <h3 style={{ fontSize: '1.3rem', display: 'flex', alignItems: 'center', gap: '8px', color: '#0f172a' }}>
              🥛 Fresh Dairy & Local Favorites (Nandini & Amul)
            </h3>
            <p style={{ color: '#64748b', fontSize: '0.84rem' }}>
              Fresh pasteurized milk, curd, ghee, and paneer with low-impact packaging
            </p>
          </div>
          <button
            onClick={() => {
              if (setSelectedCategoryFilter) setSelectedCategoryFilter('Dairy');
              setActivePage('catalog');
            }}
            style={{ background: 'none', border: 'none', color: '#059669', fontWeight: 700, fontSize: '0.88rem', display: 'flex', alignItems: 'center', gap: '4px', cursor: 'pointer' }}
          >
            All Dairy <ArrowRight size={14} />
          </button>
        </div>

        <ProductGrid
          products={products.filter(p => p.category === 'Dairy' || p.brand === 'Nandini').slice(0, 5)}
          isLoading={isLoading}
          onOpenDetails={onOpenDetails}
        />
      </section>

      {/* Popular Fast Delivery Shelf */}
      <section style={{ marginTop: '48px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
          <div>
            <h3 style={{ fontSize: '1.3rem', display: 'flex', alignItems: 'center', gap: '8px', color: '#0f172a' }}>
              <Flame size={22} color="#f97316" /> Popular Quick Commerce Essentials
            </h3>
            <p style={{ color: '#64748b', fontSize: '0.84rem' }}>
              Daily groceries and home staples with transparent environmental tagging
            </p>
          </div>
          <button
            onClick={() => setActivePage('catalog')}
            style={{ background: 'none', border: 'none', color: '#059669', fontWeight: 700, fontSize: '0.88rem', display: 'flex', alignItems: 'center', gap: '4px', cursor: 'pointer' }}
          >
            All Products <ArrowRight size={14} />
          </button>
        </div>

        <ProductGrid
          products={products.filter(p => p.category !== 'Dairy').slice(0, 5)}
          isLoading={isLoading}
          onOpenDetails={onOpenDetails}
        />
      </section>

      {/* AI Scanner Banner */}
      <section style={{
        marginTop: '56px',
        padding: '36px 32px',
        borderRadius: '24px',
        background: 'linear-gradient(135deg, #0b111e, #131d31)',
        color: 'white',
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '24px',
        border: '1px solid #1e293b',
        boxShadow: '0 20px 40px rgba(0, 0, 0, 0.2)'
      }}>
        <div style={{ maxWidth: '540px' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: 'rgba(52, 211, 153, 0.15)', color: '#34d399', border: '1px solid rgba(52, 211, 153, 0.3)', padding: '4px 10px', borderRadius: '999px', fontSize: '0.75rem', fontWeight: 700, marginBottom: '12px' }}>
            <Sparkles size={14} /> AI MobileNetV3 Polymer Detection
          </div>
          <h3 style={{ fontSize: '1.6rem', lineHeight: 1.25, marginBottom: '10px' }}>
            Scan Any Packaging In Real-Time
          </h3>
          <p style={{ color: '#94a3b8', fontSize: '0.9rem', lineHeight: 1.5 }}>
            Upload or capture packaging using your camera to instantly classify plastic resin types (#1-#6), calculate packaging emissions, and inspect Eco-Tax.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '12px' }}>
          <button
            className="btn-primary"
            onClick={() => setActivePage('packaging-scanner')}
            style={{ padding: '12px 24px', fontSize: '0.92rem' }}
          >
            <span>Launch AI Scanner</span>
            <ArrowRight size={16} />
          </button>
          <button
            className="btn-secondary"
            onClick={() => setActivePage('barcode-scanner')}
            style={{ padding: '12px 20px', fontSize: '0.92rem' }}
          >
            <span>Scan Barcode</span>
          </button>
        </div>
      </section>
    </div>
  );
}
