import React from 'react';
import { Plus, Minus, Leaf, Activity, Sparkles, Scale } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import EcoScoreBadge from './EcoScoreBadge';

export default function ProductCard({ product, onOpenDetails }) {
  const { getItemQuantity, addToCart, updateQuantity } = useCart();
  const { addToast } = useToast();

  const qty = getItemQuantity(product.id);

  const handleAdd = (e) => {
    e.stopPropagation();
    addToCart(product, 1);
    addToast(`Added "${product.name}" to cart 🌱`, 'success');
  };

  const handleIncrement = (e) => {
    e.stopPropagation();
    updateQuantity(product.id, qty + 1);
  };

  const handleDecrement = (e) => {
    e.stopPropagation();
    updateQuantity(product.id, qty - 1);
    if (qty === 1) {
      addToast(`Removed "${product.name}" from cart`, 'info');
    }
  };

  return (
    <div className="product-card" onClick={() => onOpenDetails(product)}>
      {/* Image and EcoScore Badge */}
      <div className="product-image-container">
        <img
          src={product.image}
          alt={product.name}
          className="product-img"
          loading="lazy"
          onError={(e) => {
            e.target.src = 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&auto=format&fit=crop&q=80';
          }}
        />
        <div className="product-score-badge">
          <EcoScoreBadge ecoScore={product.ecoScore} size="sm" />
        </div>
      </div>

      {/* Body */}
      <div className="product-body">
        <div className="product-brand">{product.brand}</div>
        <h3 className="product-name" title={product.name}>
          {product.name}
        </h3>

        {/* Packaging Specification Pill */}
        <div className="product-packaging-info">
          <span title="Packaging Material & Resin Identification Code">
            <strong>{product.material}</strong> {product.resinId}
          </span>
          <span>•</span>
          <span title="Packaging Weight">
            <Scale size={11} /> {product.packagingWeightGrams}g
          </span>
          <span>•</span>
          <span title="Post-Consumer Recycled (PCR) Percentage">
            <Sparkles size={11} color="#059669" /> {product.pcrRatio ? `${Math.round(product.pcrRatio * 100)}% PCR` : '0% PCR'}
          </span>
        </div>

        {/* Environmental Impact Badges */}
        <div className="eco-stats-row">
          <div className="carbon-badge" title="Dynamic Packaging Carbon Footprint">
            <Activity size={12} />
            <span>{Number(product.carbonFootprint).toFixed(2)} g CO₂e</span>
          </div>

          <div className="eco-tax-badge" title="Dynamic Packaging Eco-Tax">
            <Leaf size={12} />
            <span>Eco-Tax: ₹{Number(product.ecoTax).toFixed(2)}</span>
          </div>
        </div>

        {/* Footer with Price & Quick-Commerce Add Stepper */}
        <div className="product-footer">
          <div className="product-price">
            ₹{product.price}
          </div>

          {qty === 0 ? (
            <button className="btn-add-cart" onClick={handleAdd}>
              <Plus size={14} />
              <span>Add</span>
            </button>
          ) : (
            <div className="qty-counter" onClick={(e) => e.stopPropagation()}>
              <button className="qty-btn" onClick={handleDecrement} title="Decrease">
                <Minus size={14} />
              </button>
              <span className="qty-value">{qty}</span>
              <button className="qty-btn" onClick={handleIncrement} title="Increase">
                <Plus size={14} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
