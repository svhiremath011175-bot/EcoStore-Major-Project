import React, { createContext, useContext, useState, useEffect } from 'react';
import { calculateCartTotals } from '../utils/ecoCalculator';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem('ecoscan_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('ecoscan_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  // Recalculate totals dynamically
  const cartSummary = calculateCartTotals(cartItems);

  const addToCart = (product, quantity = 1) => {
    setCartItems(prev => {
      const existingIndex = prev.findIndex(item => (item.id || item.product?.id) === product.id);
      if (existingIndex > -1) {
        const updated = [...prev];
        const currentQty = updated[existingIndex].quantity || 1;
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: currentQty + quantity
        };
        return updated;
      } else {
        return [...prev, { ...product, quantity }];
      }
    });
  };

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCartItems(prev =>
      prev.map(item =>
        item.id === productId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const removeFromCart = (productId) => {
    setCartItems(prev => prev.filter(item => item.id !== productId));
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const getItemQuantity = (productId) => {
    const item = cartItems.find(item => item.id === productId);
    return item ? item.quantity : 0;
  };

  // Pre-load the official 4-item verification test cart
  const loadVerifiedTestCart = () => {
    const verifiedItems = [
      {
        id: "P001",
        name: "2L Soda Beverage Bottle",
        brand: "Demo Brand",
        category: "Beverages",
        price: 90,
        material: "PET",
        resinId: "#1",
        packagingWeightGrams: 50,
        pcrRatio: 0,
        barcode: "890103000101",
        image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=600&auto=format&fit=crop&q=80",
        quantity: 1
      },
      {
        id: "P002",
        name: "Eco Liquid Detergent Container",
        brand: "GreenClean",
        category: "Cleaning",
        price: 350,
        material: "HDPE",
        resinId: "#2",
        packagingWeightGrams: 120,
        pcrRatio: 1.0,
        barcode: "890103000102",
        image: "https://images.unsplash.com/photo-1585670270608-b404fb0dd164?w=600&auto=format&fit=crop&q=80",
        quantity: 1
      },
      {
        id: "P003",
        name: "Hardware Tools Packaging",
        brand: "ToughCraft",
        category: "Hardware",
        price: 180,
        material: "PVC",
        resinId: "#3",
        packagingWeightGrams: 40,
        pcrRatio: 0,
        barcode: "890103000103",
        image: "https://images.unsplash.com/photo-1581783342308-f792dbdd27c5?w=600&auto=format&fit=crop&q=80",
        quantity: 1
      },
      {
        id: "P004",
        name: "Styrofoam Takeout Container",
        brand: "QuickDine",
        category: "Snacks",
        price: 65,
        material: "PS",
        resinId: "#6",
        packagingWeightGrams: 25,
        pcrRatio: 0,
        barcode: "890103000104",
        image: "https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?w=600&auto=format&fit=crop&q=80",
        quantity: 1
      }
    ];
    setCartItems(verifiedItems);
    setIsDrawerOpen(true);
  };

  return (
    <CartContext.Provider
      value={{
        cartItems: cartSummary.items,
        rawItems: cartItems,
        itemCount: cartSummary.itemCount,
        subtotal: cartSummary.subtotal,
        ecoTax: cartSummary.ecoTax,
        carbonFootprint: cartSummary.carbonFootprint,
        finalTotal: cartSummary.finalTotal,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        getItemQuantity,
        loadVerifiedTestCart,
        isDrawerOpen,
        setIsDrawerOpen
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
