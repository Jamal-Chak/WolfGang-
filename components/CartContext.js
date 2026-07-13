import React, { createContext, useContext, useEffect, useState } from 'react';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [state, setState] = useState({ cart: {}, wishlist: {} });
  const { cart, wishlist } = state;

  useEffect(() => {
    try {
      const raw = localStorage.getItem('wg_cart_v2') || '{}';
      setState(JSON.parse(raw));
    } catch (e) {
      setState({ cart: {}, wishlist: {} });
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('wg_cart_v2', JSON.stringify(state));
    } catch (e) {}
  }, [state]);

  function addItem(id, qty = 1) {
    setState((prev) => {
      const nextCart = { ...prev.cart };
      nextCart[id] = (nextCart[id] || 0) + qty;
      return { ...prev, cart: nextCart };
    });
  }

  function setItem(id, qty) {
    setState((prev) => {
      const nextCart = { ...prev.cart };
      if (qty <= 0) delete nextCart[id]; else nextCart[id] = qty;
      return { ...prev, cart: nextCart };
    });
  }

  function removeItem(id) {
    setState((prev) => {
      const nextCart = { ...prev.cart };
      delete nextCart[id];
      return { ...prev, cart: nextCart };
    });
  }

  function clearCart() {
    setState((prev) => ({ ...prev, cart: {} }));
  }

  function toggleWishlist(id) {
    setState((prev) => {
      const nextWishlist = { ...prev.wishlist };
      if (nextWishlist[id]) delete nextWishlist[id]; else nextWishlist[id] = true;
      return { ...prev, wishlist: nextWishlist };
    });
  }

  function removeWishlistItem(id) {
    setState((prev) => {
      const nextWishlist = { ...prev.wishlist };
      delete nextWishlist[id];
      return { ...prev, wishlist: nextWishlist };
    });
  }

  const totalItems = Object.values(cart).reduce((s, n) => s + n, 0);
  const wishlistCount = Object.keys(wishlist).length;

  return (
    <CartContext.Provider value={{ cart, wishlist, addItem, setItem, removeItem, clearCart, totalItems, wishlistCount, toggleWishlist, removeWishlistItem }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}

export default CartContext;
