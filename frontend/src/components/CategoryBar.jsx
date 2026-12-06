import React from 'react';
import {
  Sparkles,
  CupSoda,
  Cookie,
  ShoppingBasket,
  Home,
  Sparkle,
  Smile,
  Zap,
  Wrench,
  Leaf,
  Milk
} from 'lucide-react';

const CATEGORIES = [
  { id: 'All', name: 'All Products', icon: Sparkles },
  { id: 'Dairy', name: 'Dairy & Milk', icon: Milk },
  { id: 'Beverages', name: 'Beverages', icon: CupSoda },
  { id: 'Snacks', name: 'Snacks', icon: Cookie },
  { id: 'Grocery', name: 'Grocery', icon: ShoppingBasket },
  { id: 'Household', name: 'Household', icon: Home },
  { id: 'Cleaning', name: 'Cleaning', icon: Sparkle },
  { id: 'Personal Care', name: 'Personal Care', icon: Smile },
  { id: 'Electronics', name: 'Electronics', icon: Zap },
  { id: 'Sustainable Products', name: 'Sustainable', icon: Leaf }
];

export default function CategoryBar({ selectedCategory, onSelectCategory }) {
  return (
    <div className="category-bar-wrapper">
      <div className="category-list">
        {CATEGORIES.map(cat => {
          const IconComponent = cat.icon;
          const isActive = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              className={`category-chip ${isActive ? 'active' : ''}`}
              onClick={() => onSelectCategory(cat.id)}
            >
              <IconComponent size={18} />
              <span>{cat.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
