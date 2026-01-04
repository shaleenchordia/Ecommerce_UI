import { useEffect, useState } from "react";

const MAX_QUANTITY_PER_PRODUCT = 5;

export const useCart = () => {
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem("cart");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = product => {
    setCart(prev => {
      const existing = prev.find(p => p.id === product.id);
      if (existing) {
        const maxAllowed = Math.min(product.stock, MAX_QUANTITY_PER_PRODUCT);
        if (existing.quantity < maxAllowed) {
          return prev.map(p => p.id === product.id ? { ...p, quantity: p.quantity + 1 } : p);
        }
        return prev;
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = id => setCart(prev => prev.filter(p => p.id !== id));

  const updateQuantity = (id, qty) => {
    if (qty < 1) return;
    setCart(prev => prev.map(p => {
      if (p.id === id) {
        const maxAllowed = Math.min(p.stock, MAX_QUANTITY_PER_PRODUCT);
        return { ...p, quantity: Math.min(qty, maxAllowed) };
      }
      return p;
    }));
  };

  return { cart, addToCart, removeFromCart, updateQuantity };
};