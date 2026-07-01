import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useAddressStore = create(
  persist(
    (set, get) => ({
      addresses: [],

      // Actions
      addAddress: (address) => {
        set(state => ({
          addresses: [...state.addresses, address]
        }));
      },

      updateAddress: (id, updates) => {
        set(state => ({
          addresses: state.addresses.map(addr => 
            addr.id === id ? { ...addr, ...updates } : addr
          )
        }));
      },

      removeAddress: (id) => {
        set(state => ({
          addresses: state.addresses.filter(addr => addr.id !== id)
        }));
      },

      getAddress: (id) => {
        return get().addresses.find(addr => addr.id === id);
      }
    }),
    {
      name: 'address-storage',
    }
  )
);