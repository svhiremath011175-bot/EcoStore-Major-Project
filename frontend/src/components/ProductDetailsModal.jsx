import React, { useState } from 'react';
import {
  X,
  Plus,
  Minus,
  Leaf,
  Activity,
  Sparkles,
  Scale,
  HelpCircle,
  ChevronDown,
  ChevronUp,
  ShieldCheck,
  TrendingDown,
  ArrowRight
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import EcoScoreBadge from './EcoScoreBadge';
import { MATERIALS } from '../utils/ecoCalculator';

export default function ProductDetailsModal({ product, betterChoices = [], onClose, onSelectAlternative }) {
  const { addToCart, getItemQuantity, updateQuantity } = useCart();
  const { addToast } = useToast();
  const [showFormulaExplanation, setShowFormulaExplanation] = useState(false);

  if (!product) return null;

  const currentQtyInCart = getItemQuantity(product.id);
  const [modalQty, setModalQty] = useState(currentQtyInCart > 0 ? currentQtyInCart : 1);

  const spec = MATERIALS[product.material] || MATERIALS.PET;

  const handleAddToCart = () => {
    addToCart(product, modalQty);
    addToast(`Added ${modalQty}x "${product.name}" to cart 🌱`, 'success');
  };

  const handleQuantityChange = (newQty) => {
    const validQty = Math.max(1, newQty);
    setModalQty(validQty);
    if (currentQtyInCart > 0) {
      updateQuantity(product.id, validQty);
    }
  };

  const weightKg = (product.packagingWeightGrams / 1000).toFixed(4);
  const baseTax = (Number(weightKg) * spec.baseRate).toFixed(4);
  const taxWithTox = (Number(baseTax) * (1 + spec.toxicityFactor)).toFixed(4);
  const pcrDiscount = (Number(weightKg) * spec.maxRecyclabilityDiscount * (product.pcrRatio || 0)).toFixed(4);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose} title="Close Modal">
          <X size={20} />
        </button>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
          {/* Left Column: Image & Score */}
          <div>
            <div style={{
              width: '100%',
              aspectRatio: '1',
              borderRadius: '16px',
              overflow: 'hidden',
              background: '#f8fafc',
              position: 'relative',
              border: '1px solid #e2e8f0'
            }}>
              <img
                src={product.image}
                alt={product.name}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                onError={(e) => {
                  e.target.src = 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&auto=format&fit=crop&q=80';
                }}
              />
              <div style={{ position: 'absolute', top: '12px', right: '12px' }}>
                <EcoScoreBadge ecoScore={product.ecoScore} size="md" />
              </div>
            </div>

            {/* Quick Material Info Card */}
            <div style={{
              marginTop: '16px',
              padding: '14px',
              borderRadius: '12px',
              background: '#f0fdf4',
              border: '1px solid #bbf7d0',
              fontSize: '0.82rem',
              color: '#166534'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 700, marginBottom: '4px' }}>
                <ShieldCheck size={16} color="#16a34a" />
                <span>Packaging Material: {spec.name} ({spec.resinId})</span>
              </div>
              <p style={{ lineHeight: 1.4 }}>{spec.description}</p>
            </div>
          </div>

          {/* Right Column: Details, Packaging Spec, and Environmental Engine */}
          <div>
            <div style={{ fontSize: '0.78rem', textTransform: 'uppercase', color: '#64748b', fontWeight: 700 }}>
              {product.brand} • {product.category}
            </div>

            <h2 style={{ fontSize: '1.4rem', margin: '4px 0 10px', color: '#0f172a', lineHeight: 1.25 }}>
              {product.name}
            </h2>

            <div style={{ display: 'flex', alignItems: 'baseline', gap: '12px', marginBottom: '16px' }}>
              <span style={{ fontSize: '1.6rem', fontWeight: 800, color: '#0f172a' }}>
                ₹{product.price}
              </span>
              <span style={{ fontSize: '0.85rem', color: '#64748b' }}>
                (Inclusive of base taxes)
              </span>
            </div>

            <p style={{ color: '#475569', fontSize: '0.88rem', marginBottom: '20px', lineHeight: 1.5 }}>
              {product.description}
            </p>

            {/* Environmental Metric Summary Cards */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '12px',
              marginBottom: '20px'
            }}>
              <div style={{
                background: '#eff6ff',
                border: '1px solid #bfdbfe',
                borderRadius: '12px',
                padding: '12px'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.74rem', color: '#1e40af', fontWeight: 700 }}>
                  <Activity size={14} /> Carbon Footprint
                </div>
                <div style={{ fontSize: '1.15rem', fontWeight: 800, color: '#1e3a8a', marginTop: '4px', fontFamily: 'var(--font-mono)' }}>
                  {Number(product.carbonFootprint).toFixed(2)} <span style={{ fontSize: '0.78rem', fontWeight: 600 }}>g CO₂e</span>
                </div>
              </div>

              <div style={{
                background: '#ecfdf5',
                border: '1px solid #a7f3d0',
                borderRadius: '12px',
                padding: '12px'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.74rem', color: '#065f46', fontWeight: 700 }}>
                  <Leaf size={14} /> Dynamic Eco-Tax
                </div>
                <div style={{ fontSize: '1.15rem', fontWeight: 800, color: '#064e3b', marginTop: '4px', fontFamily: 'var(--font-mono)' }}>
                  ₹{Number(product.ecoTax).toFixed(2)}
                </div>
              </div>
            </div>

            {/* Packaging Parameters Breakdown Table */}
            <div style={{
              background: '#f8fafc',
              border: '1px solid #e2e8f0',
              borderRadius: '12px',
              padding: '14px',
              marginBottom: '20px',
              fontSize: '0.8rem'
            }}>
              <div style={{ fontWeight: 700, color: '#0f172a', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Scale size={14} color="#059669" /> Packaging Specifications
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px' }}>
                <div><strong>Resin ID:</strong> {product.resinId} ({product.material})</div>
                <div><strong>Weight:</strong> {product.packagingWeightGrams} grams</div>
                <div><strong>Base Rate:</strong> ₹{spec.baseRate.toFixed(2)}/kg</div>
                <div><strong>Toxicity Factor:</strong> {spec.toxicityFactor}</div>
                <div><strong>Recyclability Max:</strong> ₹{spec.maxRecyclabilityDiscount.toFixed(2)}/kg</div>
                <div><strong>Emission Factor:</strong> {spec.emissionFactor} g CO₂e/g</div>
                <div style={{ gridColumn: 'span 2' }}>
                  <strong>PCR Percentage:</strong> {product.pcrRatio ? `${Math.round(product.pcrRatio * 100)}%` : '0%'}
                </div>
              </div>
            </div>

            {/* "How is this calculated?" Accordion */}
            <div style={{ marginBottom: '20px' }}>
              <button
                onClick={() => setShowFormulaExplanation(!showFormulaExplanation)}
                style={{
                  width: '100%',
                  background: '#f1f5f9',
                  border: '1px solid #cbd5e1',
                  borderRadius: '10px',
                  padding: '10px 14px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  fontSize: '0.84rem',
                  fontWeight: 600,
                  color: '#0f172a'
                }}
              >
                <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <HelpCircle size={16} color="#059669" />
                  How is this calculated?
                </span>
                {showFormulaExplanation ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </button>

              {showFormulaExplanation && (
                <div style={{
                  marginTop: '10px',
                  padding: '14px',
                  background: '#ffffff',
                  border: '1px solid #94a3b8',
                  borderRadius: '10px',
                  fontSize: '0.78rem',
                  color: '#334155',
                  lineHeight: 1.6,
                  fontFamily: 'var(--font-mono)'
                }}>
                  <div style={{ fontWeight: 700, color: '#064e3b', marginBottom: '6px', fontFamily: 'var(--font-heading)' }}>
                    📐 Step-by-Step Calculation Engine
                  </div>
                  <div>1. WeightKg = {product.packagingWeightGrams} / 1000 = <strong>{weightKg} kg</strong></div>
                  <div>2. BaseTax = {weightKg} × ₹{spec.baseRate.toFixed(2)} = <strong>₹{baseTax}</strong></div>
                  <div>3. TaxWithToxicity = {baseTax} × (1 + {spec.toxicityFactor}) = <strong>₹{taxWithTox}</strong></div>
                  <div>4. PCRDiscount = {weightKg} × ₹{spec.maxRecyclabilityDiscount.toFixed(2)} × {product.pcrRatio || 0} = <strong>₹{pcrDiscount}</strong></div>
                  <div>5. Final Eco-Tax = max(0, {taxWithTox} - {pcrDiscount}) = <strong style={{ color: '#059669' }}>₹{Number(product.ecoTax).toFixed(2)}</strong></div>
                  <div style={{ marginTop: '6px', paddingTop: '6px', borderTop: '1px dashed #cbd5e1' }}>
                    6. Carbon Footprint = {product.packagingWeightGrams}g × {spec.emissionFactor} = <strong style={{ color: '#2563eb' }}>{Number(product.carbonFootprint).toFixed(2)} g CO₂e</strong>
                  </div>
                </div>
              )}
            </div>

            {/* Quantity Selector & Add to Cart */}
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                border: '1px solid #cbd5e1',
                borderRadius: '12px',
                background: '#f8fafc',
                overflow: 'hidden'
              }}>
                <button
                  onClick={() => handleQuantityChange(modalQty - 1)}
                  style={{ padding: '10px 14px', background: 'none', border: 'none', color: '#0f172a' }}
                >
                  <Minus size={16} />
                </button>
                <span style={{ minWidth: '32px', textAlign: 'center', fontWeight: 700, fontSize: '0.95rem' }}>
                  {modalQty}
                </span>
                <button
                  onClick={() => handleQuantityChange(modalQty + 1)}
                  style={{ padding: '10px 14px', background: 'none', border: 'none', color: '#0f172a' }}
                >
                  <Plus size={16} />
                </button>
              </div>

              <button
                className="btn-primary"
                onClick={handleAddToCart}
                style={{ flex: 1, justifyContent: 'center', padding: '12px 20px' }}
              >
                <Plus size={18} />
                <span>Add {modalQty} to Cart • ₹{(product.price * modalQty).toFixed(2)}</span>
              </button>
            </div>
          </div>
        </div>

        {/* "Better Eco Choice" Recommendations Section */}
        {betterChoices && betterChoices.length > 0 && (
          <div style={{
            marginTop: '32px',
            paddingTop: '20px',
            borderTop: '1px solid #e2e8f0'
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '14px'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ background: '#ecfdf5', padding: '6px', borderRadius: '8px', color: '#059669' }}>
                  <TrendingDown size={18} />
                </div>
                <div>
                  <h4 style={{ fontSize: '1rem', color: '#064e3b' }}>Better Eco Choices</h4>
                  <p style={{ fontSize: '0.78rem', color: '#64748b' }}>
                    Products with lower packaging carbon footprints in our catalog
                  </p>
                </div>
              </div>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '12px'
            }}>
              {betterChoices.map(alt => (
                <div
                  key={alt.id}
                  onClick={() => onSelectAlternative && onSelectAlternative(alt)}
                  style={{
                    background: '#ffffff',
                    border: '1px solid #a7f3d0',
                    borderRadius: '12px',
                    padding: '10px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    boxShadow: '0 2px 6px rgba(16, 185, 129, 0.08)'
                  }}
                >
                  <img
                    src={alt.image}
                    alt={alt.name}
                    style={{ width: '48px', height: '48px', borderRadius: '8px', objectFit: 'cover' }}
                  />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: '0.8rem', fontWeight: 700, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {alt.name}
                    </div>
                    <div style={{ fontSize: '0.72rem', color: '#059669', fontWeight: 600 }}>
                      {Number(alt.carbonFootprint).toFixed(1)} g CO₂e (↓ {(product.carbonFootprint - alt.carbonFootprint).toFixed(1)}g saved)
                    </div>
                  </div>
                  <ArrowRight size={14} color="#059669" />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
