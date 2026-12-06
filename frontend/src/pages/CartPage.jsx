import React from 'react';
import { useCart } from '../context/CartContext';
import {
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  Leaf,
  Activity,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  HelpCircle
} from 'lucide-react';
import EcoScoreBadge from '../components/EcoScoreBadge';

export default function CartPage({ onProceedCheckout, setActivePage }) {
  const {
    cartItems,
    itemCount,
    subtotal,
    ecoTax,
    carbonFootprint,
    finalTotal,
    updateQuantity,
    removeFromCart,
    clearCart,
    loadVerifiedTestCart
  } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="container" style={{ paddingTop: '40px', paddingBottom: '60px' }}>
        <div style={{
          background: 'white',
          border: '1px solid #e2e8f0',
          borderRadius: '24px',
          padding: '60px 24px',
          textAlign: 'center',
          maxWidth: '560px',
          margin: '0 auto',
          boxShadow: 'var(--shadow-sm)'
        }}>
          <div style={{
            width: '72px',
            height: '72px',
            borderRadius: '50%',
            background: '#ecfdf5',
            color: '#059669',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 20px'
          }}>
            <Leaf size={36} />
          </div>
          <h2 style={{ fontSize: '1.4rem', color: '#0f172a', marginBottom: '10px' }}>
            Your cart is waiting for some eco-friendly choices 🌱
          </h2>
          <p style={{ color: '#64748b', fontSize: '0.9rem', marginBottom: '24px', lineHeight: 1.5 }}>
            Explore items across beverages, cleaning, groceries and hardware, or test our verified environmental calculation engine with sample carts.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', justifyContent: 'center' }}>
            <button className="btn-primary" onClick={() => setActivePage('catalog')}>
              <ShoppingBag size={18} />
              <span>Start Shopping</span>
            </button>
            <button
              className="btn-secondary"
              style={{ color: '#064e3b', background: '#ecfdf5', borderColor: '#a7f3d0' }}
              onClick={loadVerifiedTestCart}
            >
              <Sparkles size={18} color="#059669" />
              <span>Load 4-Item Test Cart</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container" style={{ paddingTop: '24px', paddingBottom: '60px' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '12px', marginBottom: '24px' }}>
        <div>
          <h1 style={{ fontSize: '1.6rem', color: '#0f172a' }}>Shopping Cart & Eco Tally</h1>
          <p style={{ color: '#64748b', fontSize: '0.86rem' }}>
            {itemCount} items with dynamic environmental impact accounting
          </p>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button
            onClick={loadVerifiedTestCart}
            style={{
              background: '#f0fdf4',
              border: '1px solid #a7f3d0',
              color: '#065f46',
              padding: '8px 14px',
              borderRadius: '10px',
              fontSize: '0.82rem',
              fontWeight: 700,
              cursor: 'pointer'
            }}
          >
            🧪 Reset to Verified Test Cart (₹691.78)
          </button>
          <button
            onClick={clearCart}
            style={{
              background: '#ffffff',
              border: '1px solid #cbd5e1',
              color: '#ef4444',
              padding: '8px 14px',
              borderRadius: '10px',
              fontSize: '0.82rem',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              cursor: 'pointer'
            }}
          >
            <Trash2 size={15} /> Clear
          </button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '28px', alignItems: 'start' }}>
        {/* Left Column: Cart Table */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {cartItems.map(item => (
            <div
              key={item.id}
              style={{
                background: 'white',
                border: '1px solid #e2e8f0',
                borderRadius: '16px',
                padding: '16px',
                display: 'flex',
                gap: '16px',
                alignItems: 'center',
                boxShadow: 'var(--shadow-sm)'
              }}
            >
              <img
                src={item.image}
                alt={item.name}
                style={{ width: '70px', height: '70px', borderRadius: '12px', objectFit: 'cover' }}
              />

              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <h4 style={{ fontSize: '0.95rem', color: '#0f172a' }}>{item.name}</h4>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    style={{ background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer' }}
                    title="Remove item"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>

                <div style={{ fontSize: '0.78rem', color: '#64748b', margin: '4px 0 8px' }}>
                  Packaging: <strong>{item.material} {item.resinId}</strong> ({item.packagingWeightGrams}g, {item.pcrRatio ? `${Math.round(item.pcrRatio * 100)}% PCR` : '0% PCR'})
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    <span style={{ fontSize: '0.72rem', fontWeight: 600, background: '#eff6ff', color: '#1e40af', padding: '2px 8px', borderRadius: '6px' }}>
                      {Number(item.lineCarbonTotal || item.unitCarbonFootprint * item.quantity).toFixed(2)} g CO₂e
                    </span>
                    <span style={{ fontSize: '0.72rem', fontWeight: 700, background: '#ecfdf5', color: '#065f46', padding: '2px 8px', borderRadius: '6px' }}>
                      +₹{Number(item.lineEcoTaxTotal || item.unitEcoTax * item.quantity).toFixed(2)} Eco-Tax
                    </span>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <span style={{ fontSize: '1rem', fontWeight: 800, color: '#0f172a' }}>
                      ₹{item.lineBaseTotal}
                    </span>

                    <div className="qty-counter">
                      <button className="qty-btn" onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                        <Minus size={14} />
                      </button>
                      <span className="qty-value">{item.quantity}</span>
                      <button className="qty-btn" onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Right Column: Environmental & Financial Summary */}
        <div>
          <div style={{
            background: 'white',
            border: '1px solid #e2e8f0',
            borderRadius: '20px',
            padding: '24px',
            boxShadow: 'var(--shadow-md)',
            position: 'sticky',
            top: '90px'
          }}>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '16px', color: '#0f172a', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <ShieldCheck size={20} color="#059669" /> Order Summary
            </h3>

            {/* Environmental Metric Box */}
            <div style={{
              background: 'linear-gradient(135deg, #064e3b, #065f46)',
              color: 'white',
              borderRadius: '14px',
              padding: '16px',
              marginBottom: '20px'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.78rem', color: '#a7f3d0', fontWeight: 600, textTransform: 'uppercase', marginBottom: '6px' }}>
                <Activity size={14} /> Total Environmental Impact
              </div>
              <div style={{ fontSize: '1.5rem', fontWeight: 800, fontFamily: 'var(--font-mono)' }}>
                {carbonFootprint.toFixed(2)} <span style={{ fontSize: '0.85rem', fontWeight: 500 }}>g CO₂e</span>
              </div>
              <div style={{ fontSize: '0.76rem', color: '#d1fae5', marginTop: '4px' }}>
                Full transparency • Dynamic emission calculations across {itemCount} units
              </div>
            </div>

            {/* Financial Line Items */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.92rem', marginBottom: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: '#475569' }}>
                <span>Subtotal ({itemCount} items)</span>
                <span style={{ fontWeight: 700 }}>₹{subtotal.toFixed(2)}</span>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', color: '#059669' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Leaf size={15} /> Total Eco-Tax
                </span>
                <span style={{ fontWeight: 800 }}>+₹{ecoTax.toFixed(2)}</span>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', color: '#64748b', fontSize: '0.82rem' }}>
                <span>Delivery (Quick Commerce)</span>
                <span style={{ color: '#16a34a', fontWeight: 700 }}>FREE (Green Express)</span>
              </div>

              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: '1.3rem',
                fontWeight: 800,
                color: '#0f172a',
                paddingTop: '12px',
                marginTop: '4px',
                borderTop: '2px dashed #e2e8f0'
              }}>
                <span>Final Total</span>
                <span style={{ color: '#059669' }}>₹{finalTotal.toFixed(2)}</span>
              </div>
            </div>

            <button
              className="btn-primary"
              onClick={onProceedCheckout}
              style={{ width: '100%', justifyContent: 'center', padding: '14px', fontSize: '1rem' }}
            >
              <span>Proceed to Checkout</span>
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
