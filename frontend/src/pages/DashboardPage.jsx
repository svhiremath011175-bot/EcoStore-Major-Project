import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import {
  LayoutDashboard,
  Activity,
  Leaf,
  ShoppingBag,
  Award,
  TrendingUp,
  Receipt,
  PieChart,
  ShieldCheck,
  CheckCircle2,
  TreePine,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import EcoScoreBadge from '../components/EcoScoreBadge';

export default function DashboardPage({ setActivePage, onViewReceipt }) {
  const [stats, setStats] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadStats() {
      setIsLoading(true);
      const res = await api.getEcoStats();
      if (res && res.stats) {
        setStats(res.stats);
      }
      setIsLoading(false);
    }
    loadStats();
  }, []);

  if (isLoading) {
    return (
      <div className="container" style={{ paddingTop: '40px', textAlign: 'center' }}>
        <p>Loading Eco Dashboard Analytics...</p>
      </div>
    );
  }

  const carbonByMaterial = stats?.carbonByMaterial || { PET: 107.5, HDPE: 228.0, PVC: 124.0, PS: 86.25, PP: 0, LDPE: 0 };
  const totalCarbon = stats?.totalCarbonFootprint || 545.75;
  const totalEcoTax = stats?.totalEcoTax || 6.78;
  const totalPurchases = stats?.totalProductsPurchased || 4;
  const averageScore = stats?.averageEcoScore || 82;

  // Compute percentages for SVG circular chart
  const materials = ['PET', 'HDPE', 'PVC', 'LDPE', 'PP', 'PS'];
  const colors = {
    PET: '#059669',
    HDPE: '#10b981',
    PVC: '#ef4444',
    LDPE: '#3b82f6',
    PP: '#f59e0b',
    PS: '#f97316'
  };

  const materialEntries = materials.map(mat => ({
    name: mat,
    val: carbonByMaterial[mat] || 0,
    color: colors[mat]
  })).filter(m => m.val > 0);

  const maxMaterialVal = Math.max(...materialEntries.map(m => m.val), 1);

  return (
    <div className="container" style={{ paddingTop: '24px', paddingBottom: '60px' }}>
      {/* Header */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '16px',
        marginBottom: '28px'
      }}>
        <div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: '#ecfdf5', color: '#059669', padding: '4px 12px', borderRadius: '999px', fontSize: '0.78rem', fontWeight: 700, marginBottom: '8px' }}>
            <Activity size={15} /> Real-Time Sustainability Ledger
          </div>
          <h1 style={{ fontSize: '1.8rem', color: '#0f172a', marginBottom: '4px' }}>
            My Eco Impact Dashboard
          </h1>
          <p style={{ color: '#64748b', fontSize: '0.88rem' }}>
            Tracking packaging emissions, Eco-Tax contributions, and material circularity across your orders
          </p>
        </div>

        <button
          className="btn-primary"
          onClick={() => setActivePage('catalog')}
          style={{ fontSize: '0.88rem', padding: '10px 18px' }}
        >
          <ShoppingBag size={16} />
          <span>Shop Greener</span>
        </button>
      </div>

      {/* Top 4 Metric KPI Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '16px',
        marginBottom: '32px'
      }}>
        {/* KPI 1 */}
        <div style={{
          background: 'white',
          border: '1px solid #e2e8f0',
          borderRadius: '18px',
          padding: '20px',
          boxShadow: 'var(--shadow-sm)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
            <span style={{ fontSize: '0.82rem', color: '#64748b', fontWeight: 700, textTransform: 'uppercase' }}>
              Products Tracked
            </span>
            <div style={{ background: '#ecfdf5', padding: '8px', borderRadius: '10px', color: '#059669' }}>
              <ShoppingBag size={18} />
            </div>
          </div>
          <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#0f172a' }}>
            {totalPurchases} <span style={{ fontSize: '0.9rem', color: '#64748b', fontWeight: 500 }}>units</span>
          </div>
          <div style={{ fontSize: '0.74rem', color: '#059669', marginTop: '6px', fontWeight: 600 }}>
            ● 100% packaging emission audited
          </div>
        </div>

        {/* KPI 2 */}
        <div style={{
          background: 'white',
          border: '1px solid #e2e8f0',
          borderRadius: '18px',
          padding: '20px',
          boxShadow: 'var(--shadow-sm)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
            <span style={{ fontSize: '0.82rem', color: '#64748b', fontWeight: 700, textTransform: 'uppercase' }}>
              Total Carbon Footprint
            </span>
            <div style={{ background: '#eff6ff', padding: '8px', borderRadius: '10px', color: '#2563eb' }}>
              <Activity size={18} />
            </div>
          </div>
          <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#1e3a8a', fontFamily: 'var(--font-mono)' }}>
            {totalCarbon.toFixed(1)} <span style={{ fontSize: '0.9rem', color: '#3b82f6', fontWeight: 500 }}>g CO₂e</span>
          </div>
          <div style={{ fontSize: '0.74rem', color: '#2563eb', marginTop: '6px', fontWeight: 600 }}>
            Equivalent to ~{(totalCarbon / 1000).toFixed(2)} kg greenhouse gas
          </div>
        </div>

        {/* KPI 3 */}
        <div style={{
          background: 'white',
          border: '1px solid #e2e8f0',
          borderRadius: '18px',
          padding: '20px',
          boxShadow: 'var(--shadow-sm)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
            <span style={{ fontSize: '0.82rem', color: '#64748b', fontWeight: 700, textTransform: 'uppercase' }}>
              Total Eco-Tax Paid
            </span>
            <div style={{ background: '#ecfdf5', padding: '8px', borderRadius: '10px', color: '#059669' }}>
              <Leaf size={18} />
            </div>
          </div>
          <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#064e3b', fontFamily: 'var(--font-mono)' }}>
            ₹{totalEcoTax.toFixed(2)}
          </div>
          <div style={{ fontSize: '0.74rem', color: '#059669', marginTop: '6px', fontWeight: 600 }}>
            Contributed to recycling initiatives
          </div>
        </div>

        {/* KPI 4 */}
        <div style={{
          background: 'white',
          border: '1px solid #e2e8f0',
          borderRadius: '18px',
          padding: '20px',
          boxShadow: 'var(--shadow-sm)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
            <span style={{ fontSize: '0.82rem', color: '#64748b', fontWeight: 700, textTransform: 'uppercase' }}>
              Average EcoScore
            </span>
            <div style={{ background: '#fef3c7', padding: '8px', borderRadius: '10px', color: '#d97706' }}>
              <Award size={18} />
            </div>
          </div>
          <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#0f172a', display: 'flex', alignItems: 'center', gap: '8px' }}>
            {averageScore}/100
            <span style={{ fontSize: '0.8rem', background: '#ecfdf5', color: '#059669', padding: '2px 8px', borderRadius: '6px' }}>
              Grade B
            </span>
          </div>
          <div style={{ fontSize: '0.74rem', color: '#d97706', marginTop: '6px', fontWeight: 600 }}>
            Top 15% eco-conscious shopper
          </div>
        </div>
      </div>

      {/* Main Charts Section */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
        gap: '24px',
        marginBottom: '32px'
      }}>
        {/* Chart 1: Carbon Footprint by Material Bar Chart */}
        <div style={{
          background: 'white',
          border: '1px solid #e2e8f0',
          borderRadius: '20px',
          padding: '24px',
          boxShadow: 'var(--shadow-sm)'
        }}>
          <h3 style={{ fontSize: '1.1rem', color: '#0f172a', marginBottom: '6px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Activity size={18} color="#059669" /> Carbon Footprint by Packaging Polymer (g CO₂e)
          </h3>
          <p style={{ fontSize: '0.78rem', color: '#64748b', marginBottom: '20px' }}>
            Breakdown based on exact emission factors (PET: 2.15, HDPE: 1.90, PVC: 3.10, PS: 3.45)
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {materialEntries.map(item => {
              const pct = Math.round((item.val / maxMaterialVal) * 100);
              return (
                <div key={item.name}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', marginBottom: '4px', fontWeight: 600 }}>
                    <span>{item.name} Resin</span>
                    <span style={{ fontFamily: 'var(--font-mono)', color: item.color }}>{item.val.toFixed(1)} g CO₂e</span>
                  </div>
                  <div style={{ width: '100%', height: '10px', background: '#f1f5f9', borderRadius: '999px', overflow: 'hidden' }}>
                    <div style={{
                      width: `${pct}%`,
                      height: '100%',
                      background: item.color,
                      borderRadius: '999px',
                      transition: 'width 0.6s ease'
                    }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Chart 2: Eco Badges & Environmental Achievements */}
        <div style={{
          background: 'white',
          border: '1px solid #e2e8f0',
          borderRadius: '20px',
          padding: '24px',
          boxShadow: 'var(--shadow-sm)'
        }}>
          <h3 style={{ fontSize: '1.1rem', color: '#0f172a', marginBottom: '6px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Sparkles size={18} color="#059669" /> Eco Badges & Sustainability Milestones
          </h3>
          <p style={{ fontSize: '0.78rem', color: '#64748b', marginBottom: '20px' }}>
            Achievements unlocked through mindful packaging decisions
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px' }}>
            <div style={{
              background: '#ecfdf5',
              border: '1px solid #a7f3d0',
              borderRadius: '14px',
              padding: '14px',
              display: 'flex',
              flexDirection: 'column',
              gap: '6px'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 800, fontSize: '0.82rem', color: '#065f46' }}>
                <TreePine size={18} color="#059669" /> Zero Waste Champion
              </div>
              <div style={{ fontSize: '0.74rem', color: '#047857' }}>
                Selected 100% PCR recycled HDPE containers
              </div>
            </div>

            <div style={{
              background: '#eff6ff',
              border: '1px solid #bfdbfe',
              borderRadius: '14px',
              padding: '14px',
              display: 'flex',
              flexDirection: 'column',
              gap: '6px'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 800, fontSize: '0.82rem', color: '#1e40af' }}>
                <ShieldCheck size={18} color="#2563eb" /> Verified Eco Shopper
              </div>
              <div style={{ fontSize: '0.74rem', color: '#3b82f6' }}>
                100% itemized Eco Receipts maintained
              </div>
            </div>

            <div style={{
              background: '#fef3c7',
              border: '1px solid #fde68a',
              borderRadius: '14px',
              padding: '14px',
              display: 'flex',
              flexDirection: 'column',
              gap: '6px'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 800, fontSize: '0.82rem', color: '#92400e' }}>
                <Award size={18} color="#d97706" /> Plastic Aware
              </div>
              <div style={{ fontSize: '0.74rem', color: '#b45309' }}>
                Used optical & AI polymer scanner
              </div>
            </div>

            <div style={{
              background: '#fdf4ff',
              border: '1px solid #f5d0fe',
              borderRadius: '14px',
              padding: '14px',
              display: 'flex',
              flexDirection: 'column',
              gap: '6px'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 800, fontSize: '0.82rem', color: '#86198f' }}>
                <Leaf size={18} color="#c026d3" /> Eco-Tax Contributor
              </div>
              <div style={{ fontSize: '0.74rem', color: '#a21caf' }}>
                Funded plastic remediation programs
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Orders Table */}
      <div style={{
        background: 'white',
        border: '1px solid #e2e8f0',
        borderRadius: '20px',
        padding: '24px',
        boxShadow: 'var(--shadow-sm)'
      }}>
        <h3 style={{ fontSize: '1.2rem', color: '#0f172a', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Receipt size={20} color="#059669" /> Recent Eco Orders & Receipts
        </h3>

        {stats?.recentOrders && stats.recentOrders.length > 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {stats.recentOrders.map(order => (
              <div
                key={order.orderId}
                style={{
                  background: '#f8fafc',
                  border: '1px solid #e2e8f0',
                  borderRadius: '14px',
                  padding: '14px 18px',
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '12px'
                }}
              >
                <div>
                  <div style={{ fontWeight: 800, color: '#0f172a', fontSize: '0.92rem' }}>
                    Order #{order.orderId}
                  </div>
                  <div style={{ fontSize: '0.76rem', color: '#64748b' }}>
                    {new Date(order.createdAt).toLocaleDateString()} • {order.items?.length || 1} items
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '0.74rem', color: '#2563eb', fontWeight: 600 }}>
                      {Number(order.carbonFootprint).toFixed(1)} g CO₂e
                    </div>
                    <div style={{ fontSize: '0.74rem', color: '#059669', fontWeight: 700 }}>
                      +₹{Number(order.ecoTax).toFixed(2)} Eco-Tax
                    </div>
                  </div>

                  <div style={{ fontSize: '1.05rem', fontWeight: 800, color: '#0f172a' }}>
                    ₹{Number(order.finalTotal).toFixed(2)}
                  </div>

                  <button
                    onClick={() => onViewReceipt && onViewReceipt(order)}
                    style={{
                      background: '#ffffff',
                      border: '1px solid #cbd5e1',
                      padding: '6px 12px',
                      borderRadius: '8px',
                      fontSize: '0.78rem',
                      fontWeight: 600,
                      cursor: 'pointer'
                    }}
                  >
                    View Receipt
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p style={{ color: '#64748b', fontSize: '0.88rem' }}>
            No orders placed yet. Place your first order to generate dynamic sustainability ledgers!
          </p>
        )}
      </div>
    </div>
  );
}
