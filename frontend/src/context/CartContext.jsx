import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const CartContext = createContext(null);
const STORAGE_KEY = 'the-beauty-corner-cart-v1';

function readCart() {
  try {
    const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(readCart);

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(items)); } catch { /* Cart remains usable for this session. */ }
  }, [items]);

  const addItem = (product, variant, quantity = 1) => {
    const key = String(variant.id);
    const unitPrice = Number(variant.priceOverride ?? product.salePrice ?? product.regularPrice);
    const variantLabel = Object.entries(variant.attributes || {}).map(([name, value]) => name + ': ' + value).join(' · ');
    setItems((current) => {
      const existing = current.find((item) => item.variantId === key);
      if (existing) return current.map((item) => item.variantId === key ? { ...item, quantity: Math.min(20, item.quantity + quantity) } : item);
      return [...current, {
        productId: product.id,
        variantId: key,
        slug: product.slug,
        name: product.name,
        image: product.images?.[0]?.url || '',
        variantLabel,
        unitPrice,
        quantity: Math.min(20, Math.max(1, quantity)),
      }];
    });
  };

  const updateQuantity = (variantId, quantity) => {
    const safe = Math.max(1, Math.min(20, Number(quantity) || 1));
    setItems((current) => current.map((item) => item.variantId === String(variantId) ? { ...item, quantity: safe } : item));
  };
  const removeItem = (variantId) => setItems((current) => current.filter((item) => item.variantId !== String(variantId)));
  const clearCart = () => setItems([]);
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const value = useMemo(() => ({ items, itemCount, subtotal, addItem, updateQuantity, removeItem, clearCart }), [items, itemCount, subtotal]);
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const value = useContext(CartContext);
  if (!value) throw new Error('useCart must be used inside CartProvider');
  return value;
}
