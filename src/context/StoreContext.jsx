import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import { SEED_PRODUCTS } from '../data/seedProducts';
import { SEED_CATEGORIES } from '../data/seedCategories';
import { SEED_ORDERS } from '../data/seedOrders';
import { slugify } from '../utils/format';

const STORAGE_KEYS = {
  products: 'pooja_items_products_v1',
  categories: 'pooja_items_categories_v1',
  cart: 'pooja_items_cart_v1',
  wishlist: 'pooja_items_wishlist_v1',
  orders: 'pooja_items_orders_v1',
  settings: 'pooja_items_settings_v1',
};

const DEFAULT_SETTINGS = {
  deliveryCharge: 79,
  freeDeliveryThreshold: 1499,
};

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors in demo mode
  }
}

const StoreContext = createContext(null);

export function StoreProvider({ children }) {
  const [products, setProducts] = useState(() => readStorage(STORAGE_KEYS.products, SEED_PRODUCTS));
  const [categories, setCategories] = useState(() =>
    readStorage(STORAGE_KEYS.categories, SEED_CATEGORIES)
  );
  const [cart, setCart] = useState(() => readStorage(STORAGE_KEYS.cart, []));
  const [wishlist, setWishlist] = useState(() => readStorage(STORAGE_KEYS.wishlist, []));
  const [orders, setOrders] = useState(() => readStorage(STORAGE_KEYS.orders, SEED_ORDERS));
  const [settings, setSettings] = useState(() =>
    readStorage(STORAGE_KEYS.settings, DEFAULT_SETTINGS)
  );
  const [toasts, setToasts] = useState([]);

  useEffect(() => writeStorage(STORAGE_KEYS.products, products), [products]);
  useEffect(() => writeStorage(STORAGE_KEYS.categories, categories), [categories]);
  useEffect(() => writeStorage(STORAGE_KEYS.cart, cart), [cart]);
  useEffect(() => writeStorage(STORAGE_KEYS.wishlist, wishlist), [wishlist]);
  useEffect(() => writeStorage(STORAGE_KEYS.orders, orders), [orders]);
  useEffect(() => writeStorage(STORAGE_KEYS.settings, settings), [settings]);

  const showToast = useCallback((message, type = 'success') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev.slice(-2), { id, message, type }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 3200);
  }, []);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  // Cart Actions
  const addToCart = useCallback(
    (productId, quantity = 1) => {
      const product = products.find((p) => p.id === productId);
      if (!product) return;
      if (product.stock <= 0) {
        showToast(`${product.name} is currently out of stock`, 'error');
        return;
      }

      setCart((prev) => {
        const existing = prev.find((item) => item.productId === productId);
        if (existing) {
          const nextQty = Math.min(product.stock, existing.quantity + quantity);
          return prev.map((item) =>
            item.productId === productId ? { ...item, quantity: nextQty } : item
          );
        }
        return [...prev, { productId, quantity: Math.min(product.stock, quantity) }];
      });
      showToast(`Added "${product.name}" to your cart`);
    },
    [products, showToast]
  );

  const updateCartQty = useCallback(
    (productId, nextQty) => {
      const product = products.find((p) => p.id === productId);
      if (nextQty <= 0) {
        setCart((prev) => prev.filter((item) => item.productId !== productId));
        return;
      }
      const maxStock = product ? Math.max(1, product.stock) : 99;
      const clamped = Math.min(nextQty, maxStock);
      setCart((prev) =>
        prev.map((item) => (item.productId === productId ? { ...item, quantity: clamped } : item))
      );
    },
    [products]
  );

  const removeFromCart = useCallback(
    (productId) => {
      const product = products.find((p) => p.id === productId);
      setCart((prev) => prev.filter((item) => item.productId !== productId));
      if (product) {
        showToast(`Removed "${product.name}" from cart`, 'warning');
      }
    },
    [products, showToast]
  );

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  // Wishlist Actions
  const toggleWishlist = useCallback(
    (productId) => {
      const product = products.find((p) => p.id === productId);
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        if (exists) {
          if (product) showToast(`Removed from wishlist`, 'warning');
          return prev.filter((id) => id !== productId);
        }
        if (product) showToast(`Saved "${product.name}" to wishlist`);
        return [...prev, productId];
      });
    },
    [products, showToast]
  );

  // Enriched Cart Data
  const cartItems = useMemo(() => {
    return cart
      .map((entry) => {
        const product = products.find((p) => p.id === entry.productId);
        if (!product) return null;
        return {
          ...entry,
          product,
          lineTotal: product.price * entry.quantity,
        };
      })
      .filter(Boolean);
  }, [cart, products]);

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const cartSubtotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.lineTotal, 0),
    [cartItems]
  );

  const deliveryCharge = useMemo(() => {
    if (cartSubtotal === 0) return 0;
    return cartSubtotal >= settings.freeDeliveryThreshold ? 0 : Number(settings.deliveryCharge || 0);
  }, [cartSubtotal, settings]);

  const cartTotal = cartSubtotal + deliveryCharge;

  // Order Actions
  const placeDemoOrder = useCallback(
    (customer, paymentMethod) => {
      const orderNum = 1042 + orders.length;
      const newOrder = {
        id: `PI-2026-${orderNum}`,
        createdAt: new Date().toISOString(),
        customer,
        paymentMethod,
        status: 'Confirmed',
        items: cartItems.map((item) => ({
          productId: item.productId,
          name: item.product.name,
          price: item.product.price,
          quantity: item.quantity,
          image: item.product.images[0],
        })),
        subtotal: cartSubtotal,
        deliveryCharge,
        total: cartTotal,
      };

      setOrders((prev) => [newOrder, ...prev]);

      // Decrement demo stock
      setProducts((prev) =>
        prev.map((prod) => {
          const ordered = cartItems.find((ci) => ci.productId === prod.id);
          if (!ordered) return prod;
          return { ...prod, stock: Math.max(0, prod.stock - ordered.quantity) };
        })
      );

      setCart([]);
      showToast(`Demo order ${newOrder.id} placed successfully`);
      return newOrder;
    },
    [orders.length, cartItems, cartSubtotal, deliveryCharge, cartTotal, showToast]
  );

  const updateOrderStatus = useCallback(
    (orderId, status) => {
      setOrders((prev) =>
        prev.map((ord) => (ord.id === orderId ? { ...ord, status } : ord))
      );
      showToast(`Order ${orderId} updated to ${status}`);
    },
    [showToast]
  );

  // Admin Product CRUD
  const addProduct = useCallback(
    (data) => {
      const id = `${slugify(data.name) || 'product'}-${Date.now().toString(36).slice(-4)}`;
      const newProduct = {
        id,
        name: data.name.trim(),
        sku: data.sku?.trim() || `PI-${Math.floor(100 + Math.random() * 899)}`,
        categoryId: data.categoryId,
        price: Number(data.price) || 0,
        originalPrice: data.originalPrice ? Number(data.originalPrice) : Number(data.price) || 0,
        stock: Math.max(0, Number(data.stock) || 0),
        rating: 4.8,
        reviewCount: 0,
        bestSeller: Boolean(data.bestSeller),
        featured: Boolean(data.featured),
        isNew: true,
        shortDescription: data.shortDescription?.trim() || data.description?.trim().slice(0, 120) || '',
        description: data.description?.trim() || '',
        images: data.images?.length ? data.images : ['/images/cat-pooja-essentials.jpg'],
        specs: data.specs || { Material: 'Traditional Craft' },
        inBox: data.inBox?.length ? data.inBox : [data.name.trim()],
        createdAt: new Date().toISOString(),
      };
      setProducts((prev) => [newProduct, ...prev]);
      showToast(`Added "${newProduct.name}" to catalog`);
      return newProduct;
    },
    [showToast]
  );

  const updateProduct = useCallback(
    (productId, updates) => {
      setProducts((prev) =>
        prev.map((p) =>
          p.id === productId
            ? {
                ...p,
                ...updates,
                price: updates.price !== undefined ? Number(updates.price) : p.price,
                originalPrice:
                  updates.originalPrice !== undefined ? Number(updates.originalPrice) : p.originalPrice,
                stock: updates.stock !== undefined ? Math.max(0, Number(updates.stock)) : p.stock,
              }
            : p
        )
      );
      showToast('Product updated');
    },
    [showToast]
  );

  const deleteProduct = useCallback(
    (productId) => {
      const target = products.find((p) => p.id === productId);
      setProducts((prev) => prev.filter((p) => p.id !== productId));
      setCart((prev) => prev.filter((ci) => ci.productId !== productId));
      setWishlist((prev) => prev.filter((id) => id !== productId));
      if (target) showToast(`Deleted "${target.name}"`, 'warning');
    },
    [products, showToast]
  );

  // Admin Category CRUD
  const addCategory = useCallback(
    (data) => {
      const id = slugify(data.name) || `cat-${Date.now().toString(36).slice(-4)}`;
      if (categories.some((c) => c.id === id)) {
        showToast('A category with that name already exists', 'error');
        return null;
      }
      const newCat = {
        id,
        name: data.name.trim(),
        tagline: data.tagline?.trim() || 'Curated collection',
        image: data.image || '/images/cat-pooja-essentials.jpg',
        featured: true,
      };
      setCategories((prev) => [...prev, newCat]);
      showToast(`Added category "${newCat.name}"`);
      return newCat;
    },
    [categories, showToast]
  );

  const updateCategory = useCallback(
    (categoryId, updates) => {
      setCategories((prev) =>
        prev.map((c) => (c.id === categoryId ? { ...c, ...updates } : c))
      );
      showToast('Category updated');
    },
    [showToast]
  );

  const deleteCategory = useCallback(
    (categoryId) => {
      const assignedCount = products.filter((p) => p.categoryId === categoryId).length;
      if (assignedCount > 0) {
        showToast(`Reassign ${assignedCount} product(s) before deleting this category`, 'error');
        return false;
      }
      setCategories((prev) => prev.filter((c) => c.id !== categoryId));
      showToast('Category removed', 'warning');
      return true;
    },
    [products, showToast]
  );

  const updateSettings = useCallback(
    (updates) => {
      setSettings((prev) => ({ ...prev, ...updates }));
      showToast('Store settings saved');
    },
    [showToast]
  );

  const resetDemoData = useCallback(() => {
    setProducts(SEED_PRODUCTS);
    setCategories(SEED_CATEGORIES);
    setOrders(SEED_ORDERS);
    setSettings(DEFAULT_SETTINGS);
    showToast('Demo catalog & orders restored to defaults');
  }, [showToast]);

  const getCategoryName = useCallback(
    (categoryId) => categories.find((c) => c.id === categoryId)?.name || 'Collection',
    [categories]
  );

  const value = {
    products,
    categories,
    cart,
    cartItems,
    cartCount,
    cartSubtotal,
    deliveryCharge,
    cartTotal,
    wishlist,
    orders,
    settings,
    toasts,
    showToast,
    dismissToast,
    addToCart,
    updateCartQty,
    removeFromCart,
    clearCart,
    toggleWishlist,
    placeDemoOrder,
    updateOrderStatus,
    addProduct,
    updateProduct,
    deleteProduct,
    addCategory,
    updateCategory,
    deleteCategory,
    updateSettings,
    resetDemoData,
    getCategoryName,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
