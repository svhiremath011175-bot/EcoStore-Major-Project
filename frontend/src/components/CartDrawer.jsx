import React from 'react';
import {
  X,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  Leaf,
  Activity,
  ShoppingBag,
  Sparkles
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';

export default function CartDrawer({ onProceedCheckout, onViewEcoImpact }) {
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
    isDrawerOpen,
    setIsDrawerOpen,
    loadVerifiedTestCart
  } = useCart();

  const { addToast } = useToast();

  if (!isDrawerOpen) return null;

  return (
    <>
      <div className="cart-drawer-backdrop" onClick={() => setIsDrawerOpen(false)} />
      <div className="cart-drawer">
        {/* Header */}
        <div className="cart-drawer-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <ShoppingBag size={20} color="#059669" />
            <h3 style={{ fontSize: '1.15rem' }}>My Eco Cart ({itemCount})</h3>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            {itemCount > 0 && (
              <button
                onClick={() => {
                  clearCart();
                  addToast('Cart cleared', 'info');
                }}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#94a3b8',
                  fontSize: '0.78rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  cursor: 'pointer'
                }}
                title="Clear all items"
              >
                <Trash2 size={14} /> Clear
              </button>
            )}
            <button
              onClick={() => setIsDrawerOpen(false)}
              style={{
                background: '#f1f5f9',
                border: 'none',
                borderRadius: '50%',
                width: '32px',
                height: '32px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer'
              }}
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="cart-drawer-body">
          {cartItems.length === 0 ? (
            <div style={{
              textAlign: 'center',
              padding: '48px 16px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '14px'
            }}>
              <div style={{
                width: '64px',
                height: '64px',
                borderRadius: '50%',
                background: '#ecfdf5',
                color: '#059669',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <Leaf size={32} />
              </div>
              <h4 style={{ fontSize: '1.05rem', color: '#0f172a' }}>
                Your cart is waiting for some eco-friendly choices 🌱
              </h4>
              <p style={{ fontSize: '0.82rem', color: '#64748b' }}>
                Add everyday essentials and watch the dynamic carbon footprint & Eco-Tax calculate in real-time.
              </p>
              <button
                className="btn-primary"
                onClick={loadVerifiedTestCart}
                style={{ fontSize: '0.85rem', padding: '10px 18px', marginTop: '10px' }}
              >
                <Sparkles size={16} />
                <span>Load Verified 4-Item Test Cart</span>
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {cartItems.map(item => (
                <div
                  key={item.id}
                  style={{
                    background: '#ffffff',
                    border: '1px solid #e2e8f0',
                    borderRadius: '12px',
                    padding: '12px',
                    display: 'flex',
                    gap: '12px',
                    alignItems: 'center'
                  }}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    style={{ width: '56px', height: '56px', borderRadius: '8px', objectFit: 'cover' }}
                  />

                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#0f172a', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {item.name}
                    </div>

                    <div style={{ fontSize: '0.74rem', color: '#64748b', margin: '2px 0 6px' }}>
                      ₹{item.price} • {item.material} {item.resinId} ({item.packagingWeightGrams}g)
                    </div>

                    {/* Environmental footprint metrics for line item */}
                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                      <span style={{
                        fontSize: '0.68rem',
                        fontWeight: 600,
                        background: '#eff6ff',
                        color: '#1e40af',
                        padding: '2px 6px',
                        borderRadius: '4px'
                      }}>
                        {Number(item.lineCarbonTotal || item.unitCarbonFootprint * item.quantity).toFixed(2)} g CO₂e
                      </span>
                      <span style={{
                        fontSize: '0.68rem',
                        fontWeight: 700,
                        background: '#ecfdf5',
                        color: '#065f46',
                        padding: '2px 6px',
                        borderRadius: '4px'
                      }}>
                        +₹{Number(item.lineEcoTaxTotal || item.unitEcoTax * item.quantity).toFixed(2)} Tax
                      </span>
                    </div>
                  </div>

                  {/* Quantity Stepper */}
                  <div className="qty-counter" style={{ transform: 'scale(0.9)' }}>
                    <button className="qty-btn" onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                      <Minus size={13} />
                    </button>
                    <span className="qty-value">{item.quantity}</span>
                    <button className="qty-btn" onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                      <Plus size={13} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer Summary */}
        {cartItems.length > 0 && (
          <div className="cart-drawer-footer">
            {/* Environmental Impact Callout */}
            <div style={{
              background: '#ecfdf5',
              border: '1px solid #a7f3d0',
              borderRadius: '10px',
              padding: '10px 14px',
              marginBottom: '14px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Activity size={18} color="#059669" />
                <div>
                  <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#064e3b' }}>
                    Total Carbon Footprint: {carbonFootprint.toFixed(2)} g CO₂e
                  </div>
                  <div style={{ fontSize: '0.7rem', color: '#047857' }}>
                    Calculated from exact emission factors
                  </div>
                </div>
              </div>

              <button
                onClick={() => {
                  setIsDrawerOpen(false);
                  onViewEcoImpact && onViewEcoImpact();
                }}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#059669',
                  fontSize: '0.74rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  textDecoration: 'underline'
                }}
              >
                Impact Stats
              </button>
            </div>

            {/* Price & Tax Breakdown */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.86rem', marginBottom: '14px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: '#475569' }}>
                <span>Cart Subtotal</span>
                <span style={{ fontWeight: 600 }}>₹{subtotal.toFixed(2)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: '#059669' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Leaf size={14} /> Total Packaging Eco-Tax
                </span>
                <span style={{ fontWeight: 700 }}>+₹{ecoTax.toFixed(2)}</span>
              </div>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: '1.15rem',
                fontWeight: 800,
                color: '#0f172a',
                paddingTop: '8px',
                borderTop: '1px solid #e2e8f0'
              }}>
                <span>Final Total</span>
                <span style={{ color: '#059669' }}>₹{finalTotal.toFixed(2)}</span>
              </div>
            </div>

            {/* Checkout CTA */}
            <button
              className="btn-primary"
              onClick={() => {
                setIsDrawerOpen(false);
                onProceedCheckout();
              }}
              style={{ width: '100%', justifyContent: 'center', padding: '14px', fontSize: '1rem' }}
            >
              <span>Proceed to Checkout</span>
              <ArrowRight size={18} />
            </button>
          </div>
        )}
      </div>
    </>
  );
}
