import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import ProductGrid from '../components/ProductGrid';
import CategoryBar from '../components/CategoryBar';
import {
  Search,
  SlidersHorizontal,
  ArrowUpDown,
  X,
  Sparkles,
  Leaf,
  Layers,
  Activity,
  Coins
} from 'lucide-react';

const MATERIALS_LIST = ['All', 'PET', 'HDPE', 'PVC', 'LDPE', 'PP', 'PS'];
const IMPACT_LEVELS = ['All', 'Low', 'Medium', 'High'];

export default function CatalogPage({
  searchQuery,
  setSearchQuery,
  initialCategory = 'All',
  onOpenDetails
}) {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Filters State
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedMaterial, setSelectedMaterial] = useState('All');
  const [selectedImpact, setSelectedImpact] = useState('All');
  const [priceRange, setPriceRange] = useState(700);
  const [sortBy, setSortBy] = useState('score_desc');
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  useEffect(() => {
    if (initialCategory) {
      setSelectedCategory(initialCategory);
    }
  }, [initialCategory]);

  useEffect(() => {
    async function fetchFiltered() {
      setIsLoading(true);
      const params = {
        search: searchQuery,
        category: selectedCategory,
        material: selectedMaterial,
        impact: selectedImpact,
        maxPrice: priceRange,
        sort: sortBy
      };
      const res = await api.getProducts(params);
      if (res && res.products) {
        setProducts(res.products);
      }
      setIsLoading(false);
    }
    fetchFiltered();
  }, [searchQuery, selectedCategory, selectedMaterial, selectedImpact, priceRange, sortBy]);

  const handleResetFilters = () => {
    setSelectedCategory('All');
    setSelectedMaterial('All');
    setSelectedImpact('All');
    setPriceRange(700);
    setSortBy('score_desc');
    setSearchQuery('');
  };

  const hasActiveFilters =
    selectedCategory !== 'All' ||
    selectedMaterial !== 'All' ||
    selectedImpact !== 'All' ||
    priceRange < 700 ||
    Boolean(searchQuery);

  return (
    <div className="container" style={{ paddingTop: '20px' }}>
      {/* Header and Search Summary */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '16px',
        marginBottom: '20px'
      }}>
        <div>
          <h1 style={{ fontSize: '1.6rem', color: '#0f172a', marginBottom: '4px' }}>
            Eco Catalog & Products
          </h1>
          <p style={{ color: '#64748b', fontSize: '0.86rem' }}>
            {isLoading ? 'Scanning items...' : `Showing ${products.length} products with real-time carbon & Eco-Tax`}
          </p>
        </div>

        {/* Sort & Mobile Filter Toggle */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <button
            onClick={() => setShowMobileFilters(!showMobileFilters)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              background: '#ffffff',
              border: '1px solid #cbd5e1',
              padding: '8px 14px',
              borderRadius: '10px',
              fontSize: '0.85rem',
              fontWeight: 600,
              cursor: 'pointer'
            }}
          >
            <SlidersHorizontal size={16} color="#059669" />
            <span>Filters {hasActiveFilters && '•'}</span>
          </button>

          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', background: '#ffffff', border: '1px solid #cbd5e1', padding: '6px 12px', borderRadius: '10px' }}>
            <ArrowUpDown size={14} color="#64748b" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              style={{
                border: 'none',
                background: 'transparent',
                fontSize: '0.85rem',
                fontWeight: 600,
                color: '#0f172a',
                outline: 'none',
                cursor: 'pointer'
              }}
            >
              <option value="score_desc">Best EcoScore</option>
              <option value="carbon_asc">Lowest Carbon Footprint</option>
              <option value="carbon_desc">Highest Carbon Footprint</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
              <option value="eco_tax_asc">Lowest Eco-Tax</option>
            </select>
          </div>
        </div>
      </div>

      {/* Horizontal Category Scroll */}
      <CategoryBar
        selectedCategory={selectedCategory}
        onSelectCategory={(cat) => setSelectedCategory(cat)}
      />

      {/* Main Layout: Filters Sidebar (or collapsed) + Product Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: showMobileFilters ? '260px 1fr' : '1fr',
        gap: '24px',
        alignItems: 'start',
        marginTop: '16px'
      }}>
        {/* Filters Sidebar */}
        {showMobileFilters && (
          <aside style={{
            background: '#ffffff',
            border: '1px solid #e2e8f0',
            borderRadius: '16px',
            padding: '20px',
            boxShadow: 'var(--shadow-sm)',
            display: 'flex',
            flexDirection: 'column',
            gap: '20px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <h3 style={{ fontSize: '1rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <SlidersHorizontal size={16} color="#059669" /> Filter Options
              </h3>
              {hasActiveFilters && (
                <button
                  onClick={handleResetFilters}
                  style={{ background: 'none', border: 'none', color: '#ef4444', fontSize: '0.75rem', fontWeight: 700, cursor: 'pointer' }}
                >
                  Clear All
                </button>
              )}
            </div>

            {/* Material Filter */}
            <div>
              <label style={{ fontSize: '0.82rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '8px' }}>
                Packaging Material
              </label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {MATERIALS_LIST.map(mat => (
                  <button
                    key={mat}
                    onClick={() => setSelectedMaterial(mat)}
                    style={{
                      background: selectedMaterial === mat ? '#064e3b' : '#f1f5f9',
                      color: selectedMaterial === mat ? '#ffffff' : '#334155',
                      border: '1px solid transparent',
                      borderRadius: '8px',
                      padding: '4px 10px',
                      fontSize: '0.76rem',
                      fontWeight: 600,
                      cursor: 'pointer'
                    }}
                  >
                    {mat}
                  </button>
                ))}
              </div>
            </div>

            {/* Environmental Impact Filter */}
            <div>
              <label style={{ fontSize: '0.82rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '8px' }}>
                Environmental Impact
              </label>
              <div style={{ display: 'flex', gap: '6px' }}>
                {IMPACT_LEVELS.map(imp => (
                  <button
                    key={imp}
                    onClick={() => setSelectedImpact(imp)}
                    style={{
                      flex: 1,
                      background: selectedImpact === imp ? '#059669' : '#f1f5f9',
                      color: selectedImpact === imp ? '#ffffff' : '#334155',
                      border: 'none',
                      borderRadius: '8px',
                      padding: '6px 4px',
                      fontSize: '0.74rem',
                      fontWeight: 600,
                      cursor: 'pointer'
                    }}
                  >
                    {imp}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Range Slider */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', fontWeight: 700, color: '#334155', marginBottom: '6px' }}>
                <span>Max Price:</span>
                <span style={{ color: '#059669' }}>₹{priceRange}</span>
              </div>
              <input
                type="range"
                min="40"
                max="700"
                step="10"
                value={priceRange}
                onChange={(e) => setPriceRange(Number(e.target.value))}
                style={{ width: '100%', accentColor: '#059669', cursor: 'pointer' }}
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: '#94a3b8' }}>
                <span>₹40</span>
                <span>₹700</span>
              </div>
            </div>
          </aside>
        )}

        {/* Product Grid Area */}
        <main>
          {/* Active Filter Chips */}
          {hasActiveFilters && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center', marginBottom: '14px' }}>
              <span style={{ fontSize: '0.78rem', color: '#64748b' }}>Active Filters:</span>
              {searchQuery && (
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', background: '#ecfdf5', color: '#065f46', padding: '3px 8px', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 600 }}>
                  Search: "{searchQuery}" <X size={12} style={{ cursor: 'pointer' }} onClick={() => setSearchQuery('')} />
                </span>
              )}
              {selectedCategory !== 'All' && (
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', background: '#ecfdf5', color: '#065f46', padding: '3px 8px', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 600 }}>
                  Category: {selectedCategory} <X size={12} style={{ cursor: 'pointer' }} onClick={() => setSelectedCategory('All')} />
                </span>
              )}
              {selectedMaterial !== 'All' && (
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', background: '#ecfdf5', color: '#065f46', padding: '3px 8px', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 600 }}>
                  Material: {selectedMaterial} <X size={12} style={{ cursor: 'pointer' }} onClick={() => setSelectedMaterial('All')} />
                </span>
              )}
              {selectedImpact !== 'All' && (
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', background: '#ecfdf5', color: '#065f46', padding: '3px 8px', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 600 }}>
                  Impact: {selectedImpact} <X size={12} style={{ cursor: 'pointer' }} onClick={() => setSelectedImpact('All')} />
                </span>
              )}
              {priceRange < 700 && (
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', background: '#ecfdf5', color: '#065f46', padding: '3px 8px', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 600 }}>
                  ≤ ₹{priceRange} <X size={12} style={{ cursor: 'pointer' }} onClick={() => setPriceRange(700)} />
                </span>
              )}
            </div>
          )}

          <ProductGrid
            products={products}
            isLoading={isLoading}
            onOpenDetails={onOpenDetails}
            onResetFilters={handleResetFilters}
          />
        </main>
      </div>
    </div>
  );
}
