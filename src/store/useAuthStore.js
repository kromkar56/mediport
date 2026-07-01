import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { authService } from '../services/api';

export const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      token: null,
      isLoading: false,
      error: null,

      // Actions
      setUser: (user, token) => {
        set({ user, token, error: null });
      },

      sendOTP: async (to) => {
        set({ isLoading: true, error: null });
        try {
          const result = await authService.sendOTP(to);
          set({ isLoading: false });
          return result;
        } catch (error) {
          set({ 
            isLoading: false, 
            error: error.response?.data?.message || 'Failed to send OTP' 
          });
          throw error;
        }
      },

      verifyOTP: async (otp, to) => {
        set({ isLoading: true, error: null });
        try {
          const result = await authService.verifyOTP(otp, to);
          if (result.success) {
            set({ 
              user: result.user, 
              token: result.token, 
              isLoading: false,
              error: null 
            });
          } else {
            set({ 
              isLoading: false, 
              error: result.error || 'Invalid OTP' 
            });
          }
          return result;
        } catch (error) {
          set({ 
            isLoading: false, 
            error: error.response?.data?.message || 'Failed to verify OTP' 
          });
          throw error;
        }
      },

      logout: () => {
        authService.logout();
        set({ user: null, token: null, error: null });
      },

      clearError: () => set({ error: null }),

      // Initialize from localStorage
      initialize: () => {
        const token = localStorage.getItem('auth_token');
        const user = localStorage.getItem('user');
        if (token && user) {
          try {
            set({ 
              token, 
              user: JSON.parse(user) 
            });
          } catch (error) {
            console.error('Failed to parse stored user data:', error);
            authService.logout();
          }
        }
      }
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({ 
        user: state.user, 
        token: state.token 
      }),
    }
  )
);
