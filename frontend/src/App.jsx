import React, { useState } from 'react';
import { CartProvider } from './context/CartContext';
import { ToastProvider } from './context/ToastContext';

// Components
import Navbar from './components/Navbar';
import MobileBottomNav from './components/MobileBottomNav';
import CartDrawer from './components/CartDrawer';
import ProductDetailsModal from './components/ProductDetailsModal';
import Footer from './components/Footer';

// Pages
import HomePage from './pages/HomePage';
import CatalogPage from './pages/CatalogPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import ReceiptPage from './pages/ReceiptPage';
import BarcodeScannerPage from './pages/BarcodeScannerPage';
import PackagingScannerPage from './pages/PackagingScannerPage';
import DashboardPage from './pages/DashboardPage';

import { MapPin, X, Check } from 'lucide-react';

function AppContent() {
  const [activePage, setActivePage] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get('page') || 'home';
  });

  React.useEffect(() => {
    window.__setActivePage = (p) => setActivePage(p);
    const syncPageFromUrl = () => {
      const params = new URLSearchParams(window.location.search);
      const p = params.get('page');
      if (p) setActivePage(p);
    };
    syncPageFromUrl();
    window.addEventListener('popstate', syncPageFromUrl);
    const interval = setInterval(syncPageFromUrl, 500);
    return () => {
      window.removeEventListener('popstate', syncPageFromUrl);
      clearInterval(interval);
    };
  }, []);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState('All');
  const [activeModalProduct, setActiveModalProduct] = useState(null);
  const [activeReceiptOrder, setActiveReceiptOrder] = useState(null);
  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);
  const [selectedCity, setSelectedCity] = useState('Bengaluru Central (560001)');

  const cities = [
    'Bengaluru Central (560001)',
    'Mumbai South (400001)',
    'Delhi NCR (110001)',
    'Hyderabad HiTech City (500081)',
    'Chennai Adyar (600020)',
    'Pune Kothrud (411038)'
  ];

  const handleOpenProductDetails = (product) => {
    setActiveModalProduct(product);
  };

  const handleCloseProductDetails = () => {
    setActiveModalProduct(null);
  };

  const handleOrderPlaced = (order) => {
    setActiveReceiptOrder(order);
    setActivePage('receipt');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigatePage = (page) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="app-container" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Top Navigation */}
      <Navbar
        activePage={activePage}
        setActivePage={handleNavigatePage}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onOpenLocationModal={() => setIsLocationModalOpen(true)}
      />

      {/* Main Page Routing */}
      <main style={{ flex: 1 }}>
        {activePage === 'home' && (
          <HomePage
            setActivePage={handleNavigatePage}
            onOpenDetails={handleOpenProductDetails}
            setSelectedCategoryFilter={setSelectedCategoryFilter}
          />
        )}

        {activePage === 'catalog' && (
          <CatalogPage
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            initialCategory={selectedCategoryFilter}
            onOpenDetails={handleOpenProductDetails}
          />
        )}

        {activePage === 'cart' && (
          <CartPage
            setActivePage={handleNavigatePage}
            onProceedCheckout={() => handleNavigatePage('checkout')}
          />
        )}

        {activePage === 'checkout' && (
          <CheckoutPage
            setActivePage={handleNavigatePage}
            onOrderPlaced={handleOrderPlaced}
          />
        )}

        {activePage === 'receipt' && (
          <ReceiptPage
            order={activeReceiptOrder}
            setActivePage={handleNavigatePage}
          />
        )}

        {activePage === 'barcode-scanner' && (
          <BarcodeScannerPage
            onOpenDetails={handleOpenProductDetails}
          />
        )}

        {activePage === 'packaging-scanner' && (
          <PackagingScannerPage
            onOpenDetails={handleOpenProductDetails}
          />
        )}

        {activePage === 'dashboard' && (
          <DashboardPage
            setActivePage={handleNavigatePage}
            onViewReceipt={(order) => {
              setActiveReceiptOrder(order);
              setActivePage('receipt');
            }}
          />
        )}
      </main>

      {/* Slide-over Cart Drawer */}
      <CartDrawer
        onProceedCheckout={() => handleNavigatePage('checkout')}
        onViewEcoImpact={() => handleNavigatePage('dashboard')}
      />

      {/* Product Details Modal */}
      {activeModalProduct && (
        <ProductDetailsModal
          product={activeModalProduct}
          onClose={handleCloseProductDetails}
          onSelectAlternative={(altProduct) => {
            setActiveModalProduct(altProduct);
          }}
        />
      )}

      {/* Quick Location Picker Modal */}
      {isLocationModalOpen && (
        <div className="modal-backdrop" onClick={() => setIsLocationModalOpen(false)}>
          <div className="modal-content" style={{ maxWidth: '440px' }} onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={() => setIsLocationModalOpen(false)}>
              <X size={18} />
            </button>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '6px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <MapPin size={20} color="#059669" /> Select Delivery Location
            </h3>
            <p style={{ fontSize: '0.82rem', color: '#64748b', marginBottom: '16px' }}>
              Dark stores near these hubs provide 10-minute green express delivery
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {cities.map(c => (
                <div
                  key={c}
                  onClick={() => {
                    setSelectedCity(c);
                    setIsLocationModalOpen(false);
                  }}
                  style={{
                    padding: '12px 14px',
                    borderRadius: '12px',
                    border: `1px solid ${selectedCity === c ? '#059669' : '#e2e8f0'}`,
                    background: selectedCity === c ? '#f0fdf4' : '#ffffff',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    fontSize: '0.88rem',
                    fontWeight: 600,
                    color: selectedCity === c ? '#064e3b' : '#334155'
                  }}
                >
                  <span>{c}</span>
                  {selectedCity === c && <Check size={16} color="#059669" />}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Mobile Fixed Bottom Navigation */}
      <MobileBottomNav
        activePage={activePage}
        setActivePage={handleNavigatePage}
      />

      {/* Footer */}
      <Footer setActivePage={handleNavigatePage} />
    </div>
  );
}

export default function App() {
  return (
    <ToastProvider>
      <CartProvider>
        <AppContent />
      </CartProvider>
    </ToastProvider>
  );
}
