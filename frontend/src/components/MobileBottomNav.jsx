import React from 'react';
import { Home, Grid, Scan, ShoppingBag, User } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function MobileBottomNav({ activePage, setActivePage }) {
  const { itemCount, setIsDrawerOpen } = useCart();

  return (
    <nav className="mobile-nav">
      <button
        className={`mobile-nav-item ${activePage === 'home' ? 'active' : ''}`}
        onClick={() => setActivePage('home')}
      >
        <Home size={20} />
        <span>Home</span>
      </button>

      <button
        className={`mobile-nav-item ${activePage === 'catalog' ? 'active' : ''}`}
        onClick={() => setActivePage('catalog')}
      >
        <Grid size={20} />
        <span>Categories</span>
      </button>

      {/* Floating Center Scan Action Button */}
      <button
        className="mobile-nav-scan"
        onClick={() => setActivePage('packaging-scanner')}
        title="EcoScan Scanner"
      >
        <Scan size={26} />
      </button>

      <button
        className={`mobile-nav-item ${activePage === 'cart' ? 'active' : ''}`}
        onClick={() => setIsDrawerOpen(true)}
      >
        <ShoppingBag size={20} />
        <span>Cart</span>
        {itemCount > 0 && <span className="cart-badge">{itemCount}</span>}
      </button>

      <button
        className={`mobile-nav-item ${activePage === 'dashboard' ? 'active' : ''}`}
        onClick={() => setActivePage('dashboard')}
      >
        <User size={20} />
        <span>Profile</span>
      </button>
    </nav>
  );
}
