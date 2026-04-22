import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState(() => {
    try { return JSON.parse(localStorage.getItem('cart')) || []; } catch { return []; }
  });

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(items));
  }, [items]);

  const addToCart = (product, size, color, quantity = 1) => {
    setItems(prev => {
      const existing = prev.find(i => i.product._id === product._id && i.size === size && i.color === color);
      if (existing) {
        return prev.map(i =>
          i.product._id === product._id && i.size === size && i.color === color
            ? { ...i, quantity: i.quantity + quantity }
            : i
        );
      }
      return [...prev, { product, size, color, quantity }];
    });
  };

  const removeFromCart = (productId, size, color) => {
    setItems(prev => prev.filter(i => !(i.product._id === productId && i.size === size && i.color === color)));
  };

  const updateQuantity = (productId, size, color, quantity) => {
    if (quantity < 1) { removeFromCart(productId, size, color); return; }
    setItems(prev => prev.map(i =>
      i.product._id === productId && i.size === size && i.color === color
        ? { ...i, quantity } : i
    ));
  };

  const clearCart = () => setItems([]);

  const subtotal = items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
  const itemCount = items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <CartContext.Provider value={{ items, addToCart, removeFromCart, updateQuantity, clearCart, subtotal, itemCount }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within CartProvider');
  return context;
};
