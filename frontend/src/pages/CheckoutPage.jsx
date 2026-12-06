import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { api } from '../services/api';
import confetti from 'canvas-confetti';
import {
  ShieldCheck,
  CreditCard,
  QrCode,
  Truck,
  Leaf,
  Activity,
  CheckCircle2,
  Lock,
  ArrowRight,
  Plus,
  MapPin,
  Home,
  Briefcase
} from 'lucide-react';

const DEFAULT_SAVED_ADDRESSES = [
  {
    id: "addr_1",
    name: "Customer",
    phone: "+91 98765 43210",
    flat: "Flat 402, Green Residency",
    street: "Indiranagar",
    landmark: "Near Metro Station",
    city: "Bengaluru",
    state: "Karnataka",
    pincode: "560038",
    type: "Home",
    isDefault: true
  }
];

export default function CheckoutPage({ onOrderPlaced, setActivePage }) {
  const { cartItems, itemCount, subtotal, ecoTax, carbonFootprint, finalTotal, clearCart } = useCart();
  const { addToast } = useToast();

  const [addresses, setAddresses] = useState(() => {
    try {
      const saved = localStorage.getItem('ecostore_addresses');
      return saved ? JSON.parse(saved) : DEFAULT_SAVED_ADDRESSES;
    } catch {
      return DEFAULT_SAVED_ADDRESSES;
    }
  });

  const [selectedAddressId, setSelectedAddressId] = useState(() => {
    return addresses.find(a => a.isDefault)?.id || addresses[0]?.id || 'addr_1';
  });

  const [showNewAddressForm, setShowNewAddressForm] = useState(false);
  const [newAddr, setNewAddr] = useState({
    name: '',
    phone: '',
    flat: '',
    street: '',
    landmark: '',
    city: 'Bengaluru',
    state: 'Karnataka',
    pincode: '560038',
    type: 'Home',
    isDefault: false
  });

  const [deliverySlot, setDeliverySlot] = useState('fast');
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem('ecostore_addresses', JSON.stringify(addresses));
    } catch (e) {
      console.error(e);
    }
  }, [addresses]);

  const activeAddress = addresses.find(a => a.id === selectedAddressId) || addresses[0] || DEFAULT_SAVED_ADDRESSES[0];

  const handleSaveNewAddress = (e) => {
    e.preventDefault();
    if (!newAddr.name || !newAddr.phone || !newAddr.flat || !newAddr.street || !newAddr.city || !newAddr.pincode) {
      addToast('Please complete all required address fields', 'error');
      return;
    }

    const id = 'addr_' + Date.now();
    let updated = [...addresses];
    if (newAddr.isDefault) {
      updated = updated.map(a => ({ ...a, isDefault: false }));
    }
    const created = { ...newAddr, id };
    updated.unshift(created);
    setAddresses(updated);
    setSelectedAddressId(id);
    setShowNewAddressForm(false);
    addToast(`Added address: ${newAddr.type} (${newAddr.pincode}) 📍`, 'success');
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();

    if (!activeAddress) {
      addToast('Please select or add a delivery address', 'error');
      return;
    }

    if (cartItems.length === 0) {
      addToast('Cannot checkout with an empty cart', 'error');
      return;
    }

    setIsSubmitting(true);

    try {
      const orderPayload = {
        customerName: activeAddress.name,
        customerPhone: activeAddress.phone,
        customerAddress: `${activeAddress.flat}, ${activeAddress.street}`,
        customerCity: activeAddress.city,
        customerPin: activeAddress.pincode,
        shippingAddress: activeAddress,
        paymentMethod: paymentMethod === 'upi' ? 'UPI (Google Pay / QR)' : paymentMethod === 'card' ? 'Credit / Debit Card' : 'Cash on Delivery',
        deliverySlot: deliverySlot === 'fast' ? '⚡ 10-Minute Express' : '🌱 Eco-Batched Consolidated (Zero Extra Trips)',
        items: cartItems
      };

      const res = await api.createOrder(orderPayload);

      if (res && res.success && res.order) {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 }
        });

        addToast('Order placed successfully! Generated Eco Receipt 🌱', 'success');
        clearCart();
        onOrderPlaced(res.order);
      } else {
        throw new Error(res?.message || 'Order failed');
      }
    } catch (err) {
      addToast(err.message || 'Failed to place order', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="container" style={{ paddingTop: '40px', textAlign: 'center' }}>
        <h2>No items in cart to checkout</h2>
        <button className="btn-primary" onClick={() => setActivePage('catalog')} style={{ marginTop: '16px' }}>
          Back to Shop
        </button>
      </div>
    );
  }

  return (
    <div className="container" style={{ paddingTop: '24px', paddingBottom: '60px' }}>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '1.6rem', color: '#0f172a' }}>EcoStore Checkout & Delivery Verification</h1>
        <p style={{ color: '#64748b', fontSize: '0.86rem' }}>
          Select or add delivery address, choose green delivery slot, and complete payment
        </p>
      </div>

      <form onSubmit={handlePlaceOrder} style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
        gap: '32px',
        alignItems: 'start'
      }}>
        {/* Left Column: Delivery & Payment Details */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {/* Delivery Details */}
          <div style={{
            background: 'white',
            border: '1px solid #e2e8f0',
            borderRadius: '20px',
            padding: '24px',
            boxShadow: 'var(--shadow-sm)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h3 style={{ fontSize: '1.15rem', display: 'flex', alignItems: 'center', gap: '8px', color: '#0f172a' }}>
                <Truck size={20} color="#059669" /> 1. Delivery Address
              </h3>
              <button
                type="button"
                onClick={() => setShowNewAddressForm(!showNewAddressForm)}
                style={{
                  background: showNewAddressForm ? '#f1f5f9' : '#ecfdf5',
                  border: `1px solid ${showNewAddressForm ? '#cbd5e1' : '#a7f3d0'}`,
                  color: showNewAddressForm ? '#334155' : '#064e3b',
                  padding: '6px 12px',
                  borderRadius: '8px',
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px'
                }}
              >
                <Plus size={14} /> {showNewAddressForm ? 'Cancel' : 'Add New Address'}
              </button>
            </div>

            {/* Active Selected Address Card */}
            {!showNewAddressForm && activeAddress && (
              <div style={{
                background: '#f0fdf4',
                border: '2px solid #10b981',
                borderRadius: '14px',
                padding: '16px',
                marginBottom: '16px'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                  <div style={{ fontWeight: 800, fontSize: '0.96rem', color: '#064e3b' }}>
                    {activeAddress.name}
                  </div>
                  <div style={{ display: 'flex', gap: '6px' }}>
                    <span className={`address-badge ${activeAddress.type?.toLowerCase() || 'home'}`}>
                      {activeAddress.type === 'Work' ? '🏢 Work' : activeAddress.type === 'Other' ? '📍 Other' : '🏠 Home'}
                    </span>
                    {activeAddress.isDefault && <span className="address-badge default">★ Default</span>}
                  </div>
                </div>

                <div style={{ fontSize: '0.86rem', color: '#166534', lineHeight: 1.5, marginBottom: '6px' }}>
                  {activeAddress.flat}, {activeAddress.street}
                  {activeAddress.landmark && <><br /><span style={{ fontSize: '0.78rem', color: '#047857' }}>📍 Landmark: {activeAddress.landmark}</span></>}
                  <br /><strong>{activeAddress.city}, {activeAddress.state} — {activeAddress.pincode}</strong>
                </div>

                <div style={{ fontSize: '0.8rem', color: '#065f46', fontWeight: 600 }}>
                  📞 Mobile: {activeAddress.phone}
                </div>
              </div>
            )}

            {/* Quick Switch Chips */}
            {!showNewAddressForm && addresses.length > 1 && (
              <div style={{ marginBottom: '16px' }}>
                <label style={{ fontSize: '0.74rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', display: 'block', marginBottom: '8px' }}>
                  Or deliver to other saved address:
                </label>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '8px' }}>
                  {addresses.filter(a => a.id !== activeAddress.id).map(a => (
                    <button
                      key={a.id}
                      type="button"
                      onClick={() => {
                        setSelectedAddressId(a.id);
                        addToast(`Delivering to ${a.name} (${a.pincode}) 📍`, 'success');
                      }}
                      style={{
                        background: '#f8fafc',
                        border: '1px solid #e2e8f0',
                        borderRadius: '10px',
                        padding: '10px',
                        textAlign: 'left',
                        cursor: 'pointer'
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', fontWeight: 700, color: '#0f172a' }}>
                        <span>{a.name}</span>
                        <span className={`address-badge ${a.type.toLowerCase()}`} style={{ fontSize: '0.65rem', padding: '1px 4px' }}>{a.type}</span>
                      </div>
                      <div style={{ fontSize: '0.72rem', color: '#64748b', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {a.flat}, {a.pincode}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Collapsible Add New Address Form */}
            {showNewAddressForm && (
              <div style={{
                background: '#f8fafc',
                border: '1px solid #cbd5e1',
                borderRadius: '14px',
                padding: '18px',
                marginBottom: '16px'
              }}>
                <h4 style={{ fontSize: '0.95rem', color: '#0f172a', marginBottom: '12px' }}>
                  📍 Add New Delivery Address
                </h4>

                <div style={{ display: 'flex', gap: '8px', marginBottom: '14px' }}>
                  {['Home', 'Work', 'Other'].map(t => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setNewAddr({ ...newAddr, type: t })}
                      className={`address-type-btn ${newAddr.type === t ? 'active' : ''}`}
                    >
                      {t === 'Home' ? '🏠 Home' : t === 'Work' ? '🏢 Work' : '📍 Other'}
                    </button>
                  ))}
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '10px' }}>
                  <div>
                    <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '4px' }}>Full Name *</label>
                    <input
                      type="text"
                      required
                      value={newAddr.name}
                      onChange={(e) => setNewAddr({ ...newAddr, name: e.target.value })}
                      style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }}
                    />
                  </div>
                  <div>
                    <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '4px' }}>Mobile Number *</label>
                    <input
                      type="tel"
                      required
                      value={newAddr.phone}
                      onChange={(e) => setNewAddr({ ...newAddr, phone: e.target.value })}
                      style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }}
                    />
                  </div>
                </div>

                <div style={{ marginBottom: '10px' }}>
                  <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '4px' }}>Flat, House No., Building *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Flat 301, Sunshine Heights"
                    value={newAddr.flat}
                    onChange={(e) => setNewAddr({ ...newAddr, flat: e.target.value })}
                    style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }}
                  />
                </div>

                <div style={{ marginBottom: '10px' }}>
                  <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '4px' }}>Area, Street, Sector *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 100ft Road, Indiranagar"
                    value={newAddr.street}
                    onChange={(e) => setNewAddr({ ...newAddr, street: e.target.value })}
                    style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }}
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr 1fr', gap: '8px', marginBottom: '12px' }}>
                  <div>
                    <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '4px' }}>City *</label>
                    <input
                      type="text"
                      required
                      value={newAddr.city}
                      onChange={(e) => setNewAddr({ ...newAddr, city: e.target.value })}
                      style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }}
                    />
                  </div>
                  <div>
                    <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '4px' }}>State *</label>
                    <input
                      type="text"
                      required
                      value={newAddr.state}
                      onChange={(e) => setNewAddr({ ...newAddr, state: e.target.value })}
                      style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }}
                    />
                  </div>
                  <div>
                    <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '4px' }}>PIN Code *</label>
                    <input
                      type="text"
                      required
                      value={newAddr.pincode}
                      onChange={(e) => setNewAddr({ ...newAddr, pincode: e.target.value })}
                      style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem', fontFamily: 'var(--font-mono)' }}
                    />
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '8px' }}>
                  <button
                    type="button"
                    onClick={handleSaveNewAddress}
                    className="btn-primary"
                    style={{ flex: 1, justifyContent: 'center', padding: '10px' }}
                  >
                    Save & Deliver Here
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowNewAddressForm(false)}
                    style={{ background: 'white', border: '1px solid #cbd5e1', padding: '10px 16px', borderRadius: '10px', fontSize: '0.82rem', cursor: 'pointer' }}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Delivery Slot Selection */}
          <div style={{
            background: 'white',
            border: '1px solid #e2e8f0',
            borderRadius: '20px',
            padding: '24px',
            boxShadow: 'var(--shadow-sm)'
          }}>
            <h3 style={{ fontSize: '1.1rem', marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '8px', color: '#0f172a' }}>
              <Leaf size={20} color="#059669" /> 2. Delivery Mode
            </h3>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div
                onClick={() => setDeliverySlot('fast')}
                style={{
                  border: `2px solid ${deliverySlot === 'fast' ? '#059669' : '#e2e8f0'}`,
                  borderRadius: '14px',
                  padding: '14px',
                  background: deliverySlot === 'fast' ? '#f0fdf4' : 'white',
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                  <div style={{ fontWeight: 700, fontSize: '0.9rem', color: '#0f172a' }}>⚡ 10 Mins Express</div>
                  {deliverySlot === 'fast' && <CheckCircle2 size={16} color="#059669" />}
                </div>
                <div style={{ fontSize: '0.76rem', color: '#64748b' }}>Immediate delivery from closest eco hub</div>
                <div style={{ fontSize: '0.74rem', color: '#059669', fontWeight: 700, marginTop: '6px' }}>FREE</div>
              </div>

              <div
                onClick={() => setDeliverySlot('green')}
                style={{
                  border: `2px solid ${deliverySlot === 'green' ? '#059669' : '#e2e8f0'}`,
                  borderRadius: '14px',
                  padding: '14px',
                  background: deliverySlot === 'green' ? '#f0fdf4' : 'white',
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                  <div style={{ fontWeight: 700, fontSize: '0.9rem', color: '#0f172a' }}>🌱 Eco-Batched (+15m)</div>
                  {deliverySlot === 'green' && <CheckCircle2 size={16} color="#059669" />}
                </div>
                <div style={{ fontSize: '0.76rem', color: '#64748b' }}>Groups route with neighborhood orders (-30% transit carbon)</div>
                <div style={{ fontSize: '0.74rem', color: '#059669', fontWeight: 700, marginTop: '6px' }}>FREE + 10 Eco Credits</div>
              </div>
            </div>
          </div>

          {/* Payment Method */}
          <div style={{
            background: 'white',
            border: '1px solid #e2e8f0',
            borderRadius: '20px',
            padding: '24px',
            boxShadow: 'var(--shadow-sm)'
          }}>
            <h3 style={{ fontSize: '1.1rem', marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '8px', color: '#0f172a' }}>
              <Lock size={20} color="#059669" /> 3. Payment Method (Mock)
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <label style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '12px 16px',
                borderRadius: '12px',
                border: `1px solid ${paymentMethod === 'upi' ? '#059669' : '#e2e8f0'}`,
                background: paymentMethod === 'upi' ? '#f0fdf4' : 'white',
                cursor: 'pointer'
              }}>
                <input
                  type="radio"
                  name="paymentMethod"
                  value="upi"
                  checked={paymentMethod === 'upi'}
                  onChange={() => setPaymentMethod('upi')}
                  style={{ accentColor: '#059669' }}
                />
                <QrCode size={20} color="#059669" />
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.88rem' }}>UPI / QR (Google Pay, PhonePe, Paytm)</div>
                  <div style={{ fontSize: '0.74rem', color: '#64748b' }}>Instant paperless zero-contact payment</div>
                </div>
              </label>

              <label style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '12px 16px',
                borderRadius: '12px',
                border: `1px solid ${paymentMethod === 'card' ? '#059669' : '#e2e8f0'}`,
                background: paymentMethod === 'card' ? '#f0fdf4' : 'white',
                cursor: 'pointer'
              }}>
                <input
                  type="radio"
                  name="paymentMethod"
                  value="card"
                  checked={paymentMethod === 'card'}
                  onChange={() => setPaymentMethod('card')}
                  style={{ accentColor: '#059669' }}
                />
                <CreditCard size={20} color="#059669" />
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.88rem' }}>Credit / Debit Card</div>
                  <div style={{ fontSize: '0.74rem', color: '#64748b' }}>Visa, MasterCard, RuPay</div>
                </div>
              </label>

              <label style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '12px 16px',
                borderRadius: '12px',
                border: `1px solid ${paymentMethod === 'cod' ? '#059669' : '#e2e8f0'}`,
                background: paymentMethod === 'cod' ? '#f0fdf4' : 'white',
                cursor: 'pointer'
              }}>
                <input
                  type="radio"
                  name="paymentMethod"
                  value="cod"
                  checked={paymentMethod === 'cod'}
                  onChange={() => setPaymentMethod('cod')}
                  style={{ accentColor: '#059669' }}
                />
                <Truck size={20} color="#059669" />
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.88rem' }}>Cash on Delivery</div>
                  <div style={{ fontSize: '0.74rem', color: '#64748b' }}>Pay on doorstep delivery</div>
                </div>
              </label>
            </div>
          </div>
        </div>

        {/* Right Column: Order Summary with Exact Impact Breakdown */}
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
            <h3 style={{ fontSize: '1.2rem', marginBottom: '16px', color: '#0f172a' }}>
              Order Review ({itemCount} items)
            </h3>

            {/* Environmental Impact Banner */}
            <div style={{
              background: 'linear-gradient(135deg, #064e3b, #065f46)',
              color: 'white',
              borderRadius: '14px',
              padding: '16px',
              marginBottom: '20px'
            }}>
              <div style={{ fontSize: '0.78rem', color: '#a7f3d0', fontWeight: 600, textTransform: 'uppercase' }}>
                Total Packaging Carbon Footprint
              </div>
              <div style={{ fontSize: '1.5rem', fontWeight: 800, fontFamily: 'var(--font-mono)', marginTop: '4px' }}>
                {carbonFootprint.toFixed(2)} <span style={{ fontSize: '0.85rem' }}>g CO₂e</span>
              </div>
              <div style={{ fontSize: '0.76rem', color: '#d1fae5', marginTop: '4px' }}>
                Audited packaging emissions calculated for this order
              </div>
            </div>

            {/* Financial & Environmental Breakdown */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.92rem', marginBottom: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: '#475569' }}>
                <span>Subtotal ({itemCount} items)</span>
                <span style={{ fontWeight: 700 }}>₹{subtotal.toFixed(2)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: '#059669' }}>
                <span>Total Packaging Eco-Tax</span>
                <span style={{ fontWeight: 800 }}>+₹{ecoTax.toFixed(2)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: '#16a34a', fontSize: '0.82rem' }}>
                <span>Delivery Mode</span>
                <span style={{ fontWeight: 700 }}>FREE (Green Express)</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: '#475569', fontSize: '0.82rem' }}>
                <span>Deliver To</span>
                <span style={{ fontWeight: 700 }}>{activeAddress.city} ({activeAddress.pincode})</span>
              </div>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: '1.3rem',
                fontWeight: 800,
                color: '#0f172a',
                paddingTop: '12px',
                borderTop: '2px dashed #e2e8f0'
              }}>
                <span>Total Payable</span>
                <span style={{ color: '#059669' }}>₹{finalTotal.toFixed(2)}</span>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-primary"
              style={{
                width: '100%',
                justifyContent: 'center',
                padding: '14px',
                fontSize: '1rem',
                opacity: isSubmitting ? 0.7 : 1
              }}
            >
              <span>{isSubmitting ? 'Processing...' : `Place Order • ₹${finalTotal.toFixed(2)}`}</span>
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
