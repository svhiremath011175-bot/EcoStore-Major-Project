import React, { useState } from 'react';
import {
  Leaf,
  Search,
  MapPin,
  ShoppingCart,
  Scan,
  LayoutDashboard,
  Sparkles,
  ChevronDown,
  X,
  User,
  LogOut
} from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Navbar({
  activePage,
  setActivePage,
  searchQuery,
  setSearchQuery,
  onOpenLocationModal
}) {
  const { itemCount, setIsDrawerOpen, loadVerifiedTestCart } = useCart();
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  // Local state for user in React view
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('ecostore_auth_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (activePage !== 'catalog') {
      setActivePage('catalog');
    }
  };

  const handleSignOut = () => {
    localStorage.removeItem('ecostore_auth_user');
    setUser(null);
    setShowUserMenu(false);
  };

  return (
    <header className="navbar-wrapper">
      {/* Top Banner with Quick Commerce Status & Verification Shortcut */}
      <div className="top-bar">
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span className="highlight">⚡ 10 MINS DELIVERY</span>
            <span>• Verified Dynamic Environmental Impact Tracking</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <button
              onClick={loadVerifiedTestCart}
              style={{
                background: 'rgba(255, 255, 255, 0.15)',
                border: '1px solid rgba(255, 255, 255, 0.3)',
                color: '#ffffff',
                padding: '2px 8px',
                borderRadius: '6px',
                fontSize: '0.72rem',
                fontWeight: 700,
                cursor: 'pointer'
              }}
              title="Loads the 4 specification test products"
            >
              🧪 Load 4-Item Test Cart
            </button>
            <span style={{ opacity: 0.8 }}>📍 Bengaluru Central</span>
            {user ? (
              <span style={{ color: '#a7f3d0', fontSize: '0.75rem', fontWeight: 600 }}>
                👤 Hi, {user.name.split(' ')[0]} (🌱 {user.ecoPoints || 250} pts)
              </span>
            ) : (
              <span style={{ color: '#a7f3d0', fontSize: '0.75rem', fontWeight: 600 }}>
                👤 Guest User
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="container">
        <div className="nav-main">
          {/* Logo */}
          <div
            className="brand-logo"
            onClick={() => setActivePage('home')}
            style={{ cursor: 'pointer' }}
          >
            <div style={{
              width: '36px',
              height: '36px',
              borderRadius: '10px',
              background: 'linear-gradient(135deg, #10b981, #064e3b)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              boxShadow: '0 4px 10px rgba(16, 185, 129, 0.3)'
            }}>
              <Leaf size={22} />
            </div>
            <div>
              <span>EcoStore</span>
              <span className="ai-tag">AI</span>
            </div>
          </div>

          {/* Quick Commerce Location Selector */}
          <div
            className="location-picker"
            onClick={onOpenLocationModal}
            title="Change Delivery Location"
          >
            <MapPin size={16} color="#059669" />
            <div>
              <div style={{ fontWeight: 800, fontSize: '0.76rem', color: '#064e3b', lineHeight: 1.1 }}>
                10 Mins Delivery
              </div>
              <div style={{ color: '#64748b', fontSize: '0.72rem', display: 'flex', alignItems: 'center', gap: '2px' }}>
                Bengaluru 560038 <ChevronDown size={12} />
              </div>
            </div>
          </div>

          {/* Search Bar */}
          <form className="search-container" onSubmit={handleSearchSubmit}>
            <Search size={18} className="search-icon" />
            <input
              type="text"
              className="search-input"
              placeholder="Search 'soda bottle', 'detergent', 'PVC', 'PET'..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setIsSearchFocused(true)}
              onBlur={() => setIsSearchFocused(false)}
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                style={{
                  position: 'absolute',
                  right: '12px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'none',
                  border: 'none',
                  color: '#94a3b8',
                  cursor: 'pointer'
                }}
              >
                <X size={16} />
              </button>
            )}
          </form>

          {/* Nav Actions */}
          <div className="nav-actions">
            <button
              className={`nav-btn ${activePage === 'catalog' ? 'active' : ''}`}
              onClick={() => setActivePage('catalog')}
            >
              Shop
            </button>

            <button
              className={`nav-btn btn-scanner ${activePage === 'packaging-scanner' ? 'active' : ''}`}
              onClick={() => setActivePage('packaging-scanner')}
              title="MobileNetV3 AI Packaging Polymer Detector"
            >
              <Sparkles size={16} color="#059669" />
              <span>AI Packaging</span>
            </button>

            <button
              className={`nav-btn ${activePage === 'barcode-scanner' ? 'active' : ''}`}
              onClick={() => setActivePage('barcode-scanner')}
            >
              <Scan size={16} />
              <span>Barcode</span>
            </button>

            <button
              className={`nav-btn ${activePage === 'dashboard' ? 'active' : ''}`}
              onClick={() => setActivePage('dashboard')}
            >
              <LayoutDashboard size={16} />
              <span>Eco Dashboard</span>
            </button>

            {/* User Profile / Auth Button */}
            <div style={{ position: 'relative' }}>
              {user ? (
                <>
                  <button
                    className="nav-btn"
                    onClick={() => setShowUserMenu(!showUserMenu)}
                    style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '6px 12px' }}
                  >
                    <span className="user-avatar-badge">{user.avatar || 'AR'}</span>
                    <span style={{ fontWeight: 700 }}>{user.name.split(' ')[0]}</span>
                    <ChevronDown size={14} />
                  </button>

                  {showUserMenu && (
                    <div className="user-menu-dropdown">
                      <div style={{ padding: '6px 8px 10px', borderBottom: '1px solid #f1f5f9', marginBottom: '8px' }}>
                        <div style={{ fontWeight: 800, fontSize: '0.92rem', color: '#0f172a' }}>{user.name}</div>
                        <div style={{ fontSize: '0.74rem', color: '#64748b' }}>{user.email}</div>
                        <div style={{ display: 'flex', gap: '6px', marginTop: '6px' }}>
                          <span className="address-badge home" style={{ fontSize: '0.65rem' }}>🌱 {user.memberLevel}</span>
                          <span className="address-badge work" style={{ fontSize: '0.65rem' }}>{user.ecoPoints || 250} pts</span>
                        </div>
                      </div>
                      <button
                        className="user-menu-item"
                        onClick={() => { setActivePage('dashboard'); setShowUserMenu(false); }}
                      >
                        <LayoutDashboard size={16} color="#059669" /> My Eco Dashboard
                      </button>
                      <button
                        className="user-menu-item logout"
                        onClick={handleSignOut}
                      >
                        <LogOut size={16} color="#e11d48" /> Sign Out
                      </button>
                    </div>
                  )}
                </>
              ) : (
                <button
                  className="nav-btn"
                  onClick={() => {
                    const sample = {
                      id: "usr_" + Date.now(),
                      name: "Eco Shopper",
                      email: "shopper@ecostore.com",
                      avatar: "ES",
                      ecoPoints: 100,
                      memberLevel: "Eco Starter"
                    };
                    localStorage.setItem('ecostore_auth_user', JSON.stringify(sample));
                    setUser(sample);
                  }}
                  style={{ border: '1px solid #10b981', color: '#064e3b', fontWeight: 700, background: '#ecfdf5' }}
                >
                  <User size={16} /> Sign In
                </button>
              )}
            </div>

            {/* Cart Button */}
            <button
              className="nav-btn btn-cart"
              onClick={() => setIsDrawerOpen(true)}
            >
              <ShoppingCart size={18} />
              <span>Cart</span>
              {itemCount > 0 && <span className="cart-badge">{itemCount}</span>}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
