import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],
      deliveryMethod: 'delivery', // 'delivery' or 'pickup'
      selectedAddress: null,
      selectedStore: null,

      // Actions
      addItem: (product, quantity = 1) => {
        const { items } = get();
        const existingItem = items.find(item => item.id === product.id);
        
        if (existingItem) {
          set({
            items: items.map(item =>
              item.id === product.id
                ? { ...item, quantity: item.quantity + quantity }
                : item
            )
          });
        } else {
          set({
            items: [...items, { ...product, quantity }]
          });
        }
      },

      removeItem: (productId) => {
        set({
          items: get().items.filter(item => item.id !== productId)
        });
      },

      updateQuantity: (productId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(productId);
          return;
        }
        
        set({
          items: get().items.map(item =>
            item.id === productId ? { ...item, quantity } : item
          )
        });
      },

      clearCart: () => {
        set({ items: [] });
      },

      setDeliveryMethod: (method) => {
        set({ deliveryMethod: method });
      },

      setSelectedAddress: (address) => {
        set({ selectedAddress: address });
      },

      setSelectedStore: (store) => {
        set({ selectedStore: store });
      },

      // Computed values
      getTotalItems: () => {
        return get().items.reduce((total, item) => total + item.quantity, 0);
      },

      getTotalAmount: () => {
        return get().items.reduce((total, item) => total + (item.price * item.quantity), 0);
      },

      getCartSummary: () => {
        const { items, deliveryMethod, selectedAddress, selectedStore } = get();
        const totalItems = get().getTotalItems();
        const totalAmount = get().getTotalAmount();
        
        return {
          items,
          totalItems,
          totalAmount,
          deliveryMethod,
          selectedAddress,
          selectedStore,
          isValid: totalItems > 0
        };
      }
    }),
    {
      name: 'cart-storage',
    }
  )
);