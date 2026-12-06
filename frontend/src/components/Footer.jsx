import React from 'react';
import { Leaf, ShieldCheck, Heart, Github, Mail } from 'lucide-react';

export default function Footer({ setActivePage }) {
  return (
    <footer style={{
      background: '#0b111e',
      color: '#94a3b8',
      padding: '48px 0 24px',
      borderTop: '1px solid #1e293b',
      marginTop: '60px'
    }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '32px',
          marginBottom: '40px'
        }}>
          {/* Brand Col */}
          <div>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              fontFamily: 'var(--font-heading)',
              fontSize: '1.3rem',
              fontWeight: 800,
              color: '#ffffff',
              marginBottom: '12px'
            }}>
              <div style={{
                width: '32px',
                height: '32px',
                borderRadius: '8px',
                background: 'linear-gradient(135deg, #10b981, #064e3b)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white'
              }}>
                <Leaf size={18} />
              </div>
              <span>EcoStore</span>
            </div>
            <p style={{ color: '#34d399', fontWeight: 600, fontSize: '0.88rem', marginBottom: '8px' }}>
              Shop Smart. Know Your Impact.
            </p>
            <p style={{ fontSize: '0.8rem', lineHeight: 1.6, color: '#94a3b8' }}>
              EcoStore – Smart Environmental Impact Quick Commerce. Integrating real-time carbon calculations, packaging resin parameters, and dynamic Eco-Tax.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ color: '#ffffff', fontSize: '0.92rem', marginBottom: '14px' }}>Navigation</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.84rem' }}>
              <li>
                <a href="#home" onClick={(e) => { e.preventDefault(); setActivePage('home'); }} style={{ color: '#cbd5e1' }}>
                  Home
                </a>
              </li>
              <li>
                <a href="#catalog" onClick={(e) => { e.preventDefault(); setActivePage('catalog'); }} style={{ color: '#cbd5e1' }}>
                  Product Catalog
                </a>
              </li>
              <li>
                <a href="#scanner" onClick={(e) => { e.preventDefault(); setActivePage('packaging-scanner'); }} style={{ color: '#cbd5e1' }}>
                  AI Packaging Scanner
                </a>
              </li>
              <li>
                <a href="#barcode" onClick={(e) => { e.preventDefault(); setActivePage('barcode-scanner'); }} style={{ color: '#cbd5e1' }}>
                  Barcode Scanner
                </a>
              </li>
              <li>
                <a href="#dashboard" onClick={(e) => { e.preventDefault(); setActivePage('dashboard'); }} style={{ color: '#cbd5e1' }}>
                  Eco Dashboard
                </a>
              </li>
            </ul>
          </div>

          {/* Material Registry Info */}
          <div>
            <h4 style={{ color: '#ffffff', fontSize: '0.92rem', marginBottom: '14px' }}>Packaging Registry</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.84rem', color: '#94a3b8' }}>
              <li>• PET (#1) — Rate: ₹15/kg | 2.15 g CO₂e/g</li>
              <li>• HDPE (#2) — Rate: ₹18/kg | 1.90 g CO₂e/g</li>
              <li>• PVC (#3) — Rate: ₹45/kg | 3.10 g CO₂e/g</li>
              <li>• LDPE (#4) — Rate: ₹20/kg | 2.08 g CO₂e/g</li>
              <li>• PP (#5) — Rate: ₹22/kg | 1.95 g CO₂e/g</li>
              <li>• PS (#6) — Rate: ₹50/kg | 3.45 g CO₂e/g</li>
            </ul>
          </div>

          {/* Environmental Compliance */}
          <div>
            <h4 style={{ color: '#ffffff', fontSize: '0.92rem', marginBottom: '14px' }}>Calculation Standard</h4>
            <div style={{
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: '10px',
              padding: '12px',
              fontSize: '0.78rem',
              color: '#a7f3d0',
              lineHeight: 1.5
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 700, marginBottom: '4px' }}>
                <ShieldCheck size={16} color="#34d399" />
                <span>Deterministic Calculation</span>
              </div>
              Dynamic calculation of Eco-Tax & Carbon Footprint directly using resin toxicity, post-consumer recycled discount, and packaging mass.
            </div>
          </div>
        </div>

        {/* Bottom Strip */}
        <div style={{
          paddingTop: '20px',
          borderTop: '1px solid #1e293b',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '12px',
          fontSize: '0.78rem'
        }}>
          <div>
            © {new Date().getFullYear()} EcoStore. All rights reserved.
          </div>
          <div style={{ display: 'flex', gap: '16px' }}>
            <span>Privacy Policy</span>
            <span>•</span>
            <span>Terms of Service</span>
            <span>•</span>
            <span>Documentation</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
