import { useCallback, useState } from "react";
import type { Cart, CartItem, Product } from "../types";

// Local cart state — persisted in localStorage until backend integration is complete
const CART_KEY = "nidra_cart";

function loadCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_KEY);
    return raw ? (JSON.parse(raw) as CartItem[]) : [];
  } catch {
    return [];
  }
}

function saveCart(items: CartItem[]): void {
  localStorage.setItem(CART_KEY, JSON.stringify(items));
}

// Module-level state to share across hook instances
let _items: CartItem[] = loadCart();
const _listeners = new Set<() => void>();

function notifyListeners() {
  for (const fn of _listeners) fn();
}

export function useCart(products?: Product[]) {
  const [, forceUpdate] = useState(0);

  // Register listener
  const rerender = useCallback(() => forceUpdate((n) => n + 1), []);
  if (!_listeners.has(rerender)) {
    _listeners.add(rerender);
  }

  const items = _items;

  const enrichedItems: CartItem[] = items.map((item) => ({
    ...item,
    product: products?.find((p) => p.id === item.productId),
  }));

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalAmount = enrichedItems.reduce(
    (sum, item) => sum + (item.product?.price ?? 0) * item.quantity,
    0,
  );

  const cart: Cart = { items: enrichedItems, totalItems, totalAmount };

  const addToCart = useCallback(
    (productId: string, quantity = 1, color?: string) => {
      const existing = _items.find(
        (i) => i.productId === productId && i.color === color,
      );
      if (existing) {
        _items = _items.map((i) =>
          i.productId === productId && i.color === color
            ? { ...i, quantity: i.quantity + quantity }
            : i,
        );
      } else {
        _items = [..._items, { productId, quantity, color }];
      }
      saveCart(_items);
      notifyListeners();
    },
    [],
  );

  const removeFromCart = useCallback((productId: string, color?: string) => {
    _items = _items.filter(
      (i) => !(i.productId === productId && i.color === color),
    );
    saveCart(_items);
    notifyListeners();
  }, []);

  const updateQuantity = useCallback(
    (productId: string, quantity: number, color?: string) => {
      if (quantity <= 0) {
        removeFromCart(productId, color);
        return;
      }
      _items = _items.map((i) =>
        i.productId === productId && i.color === color ? { ...i, quantity } : i,
      );
      saveCart(_items);
      notifyListeners();
    },
    [removeFromCart],
  );

  const clearCart = useCallback(() => {
    _items = [];
    saveCart([]);
    notifyListeners();
  }, []);

  const isInCart = useCallback(
    (productId: string) => _items.some((i) => i.productId === productId),
    [],
  );

  return {
    cart,
    items: enrichedItems,
    totalItems,
    totalAmount,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    isInCart,
  };
}
