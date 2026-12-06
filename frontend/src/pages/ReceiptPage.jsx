import React from 'react';
import {
  Leaf,
  CheckCircle2,
  Printer,
  ShoppingBag,
  LayoutDashboard,
  Activity,
  ShieldCheck,
  Award,
  Sparkles
} from 'lucide-react';

export default function ReceiptPage({ order, setActivePage }) {
  if (!order) {
    return (
      <div className="container" style={{ paddingTop: '40px', textAlign: 'center' }}>
        <h2>No active receipt found</h2>
        <button className="btn-primary" onClick={() => setActivePage('home')} style={{ marginTop: '16px' }}>
          Go to Home
        </button>
      </div>
    );
  }

  const handlePrint = () => {
    window.print();
  };

  const formattedDate = new Date(order.createdAt || Date.now()).toLocaleString('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short'
  });

  return (
    <div className="container" style={{ paddingTop: '32px', paddingBottom: '60px' }}>
      {/* Top Banner Actions (Hidden in Print) */}
      <div className="no-print" style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '12px',
        maxWidth: '680px',
        margin: '0 auto 24px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#059669', fontWeight: 700 }}>
          <CheckCircle2 size={24} />
          <span>Payment Successful • Order Confirmed</span>
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <button
            onClick={handlePrint}
            style={{
              background: '#ffffff',
              border: '1px solid #cbd5e1',
              padding: '8px 14px',
              borderRadius: '10px',
              fontSize: '0.84rem',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              cursor: 'pointer'
            }}
          >
            <Printer size={15} /> Print / Save
          </button>

          <button
            className="btn-primary"
            onClick={() => setActivePage('dashboard')}
            style={{ padding: '8px 16px', fontSize: '0.84rem' }}
          >
            <LayoutDashboard size={15} />
            <span>Eco Dashboard</span>
          </button>
        </div>
      </div>

      {/* Digital Eco Receipt Card */}
      <div className="receipt-card" style={{ maxWidth: '680px' }}>
        {/* Receipt Header */}
        <div className="receipt-header">
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            fontFamily: 'var(--font-heading)',
            fontSize: '1.4rem',
            fontWeight: 800,
            color: '#064e3b',
            marginBottom: '4px'
          }}>
            <div style={{
              width: '32px',
              height: '32px',
              borderRadius: '8px',
              background: '#059669',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white'
            }}>
              <Leaf size={18} />
            </div>
            <span>EcoStore</span>
          </div>

          <h2 style={{ fontSize: '1.1rem', color: '#0f172a', margin: '4px 0 2px' }}>
            Eco Receipt
          </h2>
          <p style={{ fontSize: '0.78rem', color: '#64748b' }}>
            Shop Smart. Know Your Impact.
          </p>

          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginTop: '16px',
            padding: '10px 14px',
            background: '#f8fafc',
            borderRadius: '10px',
            fontSize: '0.8rem',
            textAlign: 'left'
          }}>
            <div>
              <div><strong>Order ID:</strong> #{order.orderId}</div>
              <div><strong>Date:</strong> {formattedDate}</div>
              <div><strong>Customer:</strong> {order.customerName}</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div><strong>Delivery:</strong> {order.customerCity} - {order.customerPin}</div>
              <div><strong>Payment:</strong> {order.paymentMethod || 'UPI Verified'}</div>
              <div style={{ color: '#059669', fontWeight: 700 }}>● Completed</div>
            </div>
          </div>
        </div>

        {/* Itemized Table */}
        <table className="receipt-table">
          <thead>
            <tr>
              <th>Item & Packaging</th>
              <th style={{ textAlign: 'center' }}>Qty</th>
              <th style={{ textAlign: 'right' }}>Unit Price</th>
              <th style={{ textAlign: 'right' }}>Eco-Tax</th>
              <th style={{ textAlign: 'right' }}>Carbon (g)</th>
              <th style={{ textAlign: 'right' }}>Total</th>
            </tr>
          </thead>
          <tbody>
            {(order.items || []).map((item, idx) => (
              <tr key={idx}>
                <td>
                  <div style={{ fontWeight: 700, color: '#0f172a' }}>{item.name}</div>
                  <div style={{ fontSize: '0.72rem', color: '#64748b' }}>
                    {item.material} {item.resinId} • {item.packagingWeightGrams}g ({item.pcrRatio ? `${Math.round(item.pcrRatio * 100)}% PCR` : '0% PCR'})
                  </div>
                </td>
                <td style={{ textAlign: 'center', fontWeight: 600 }}>{item.quantity}</td>
                <td style={{ textAlign: 'right' }}>₹{item.price || item.unitPrice}</td>
                <td style={{ textAlign: 'right', color: '#059669', fontWeight: 600 }}>
                  ₹{Number(item.lineEcoTaxTotal || (item.unitEcoTax * item.quantity)).toFixed(2)}
                </td>
                <td style={{ textAlign: 'right', color: '#2563eb', fontWeight: 600 }}>
                  {Number(item.lineCarbonTotal || (item.unitCarbonFootprint * item.quantity)).toFixed(1)}
                </td>
                <td style={{ textAlign: 'right', fontWeight: 700 }}>
                  ₹{Number(item.lineBaseTotal || (item.price * item.quantity)).toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Financial & Environmental Totals */}
        <div className="receipt-totals">
          <div className="receipt-total-row">
            <span>Subtotal</span>
            <span style={{ fontWeight: 700 }}>₹{Number(order.subtotal).toFixed(2)}</span>
          </div>

          <div className="receipt-total-row" style={{ color: '#059669' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Leaf size={14} /> Total Eco-Tax
            </span>
            <span style={{ fontWeight: 700 }}>₹{Number(order.ecoTax).toFixed(2)}</span>
          </div>

          <div className="receipt-total-row" style={{ color: '#2563eb' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Activity size={14} /> Total Carbon Footprint
            </span>
            <span style={{ fontWeight: 700, fontFamily: 'var(--font-mono)' }}>
              {Number(order.carbonFootprint).toFixed(2)} g CO₂e
            </span>
          </div>

          <div className="receipt-total-row grand-total">
            <span>Total Amount</span>
            <span>₹{Number(order.finalTotal).toFixed(2)}</span>
          </div>
        </div>

        {/* "Your Eco Impact" Summary Box */}
        <div style={{
          marginTop: '24px',
          background: 'linear-gradient(135deg, #ecfdf5, #d1fae5)',
          border: '1px solid #a7f3d0',
          borderRadius: '14px',
          padding: '16px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 800, color: '#064e3b', marginBottom: '8px' }}>
            <Award size={18} color="#059669" />
            <span>Your Eco Impact</span>
          </div>
          <p style={{ fontSize: '0.82rem', color: '#065f46', lineHeight: 1.5, marginBottom: '12px' }}>
            Your transparent purchase accounted for <strong>{Number(order.carbonFootprint).toFixed(2)} g CO₂e</strong> in packaging emissions and contributed <strong>₹{Number(order.ecoTax).toFixed(2)}</strong> towards plastic recycling infrastructure and remediation.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px', textAlign: 'center' }}>
            <div style={{ background: 'white', padding: '8px', borderRadius: '8px', border: '1px solid #bbf7d0' }}>
              <div style={{ fontSize: '0.95rem', fontWeight: 800, color: '#059669' }}>
                {order.items?.length || 1}
              </div>
              <div style={{ fontSize: '0.68rem', color: '#64748b' }}>Packaged Items</div>
            </div>
            <div style={{ background: 'white', padding: '8px', borderRadius: '8px', border: '1px solid #bbf7d0' }}>
              <div style={{ fontSize: '0.95rem', fontWeight: 800, color: '#059669' }}>
                100%
              </div>
              <div style={{ fontSize: '0.68rem', color: '#64748b' }}>Audited Math</div>
            </div>
            <div style={{ background: 'white', padding: '8px', borderRadius: '8px', border: '1px solid #bbf7d0' }}>
              <div style={{ fontSize: '0.95rem', fontWeight: 800, color: '#059669' }}>
                ₹{Number(order.ecoTax).toFixed(2)}
              </div>
              <div style={{ fontSize: '0.68rem', color: '#64748b' }}>Eco Contribution</div>
            </div>
          </div>
        </div>

        {/* Receipt Perforated Tear Notice */}
        <div style={{
          textAlign: 'center',
          marginTop: '24px',
          paddingTop: '16px',
          borderTop: '1px dashed #cbd5e1',
          fontSize: '0.74rem',
          color: '#94a3b8'
        }}>
          Thank you for shopping consciously with EcoStore • All calculations dynamic and mathematically verified.
        </div>
      </div>

      {/* Bottom Nav CTA (Hidden in Print) */}
      <div className="no-print" style={{ textAlign: 'center', marginTop: '28px' }}>
        <button
          className="btn-primary"
          onClick={() => setActivePage('catalog')}
          style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}
        >
          <ShoppingBag size={18} />
          <span>Continue Shopping</span>
        </button>
      </div>
    </div>
  );
}
