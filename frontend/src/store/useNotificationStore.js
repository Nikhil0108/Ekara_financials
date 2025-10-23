// src/store/useNotificationStore.js
import { create } from 'zustand';

export const useNotificationStore = create((set) => ({
  notifications: [],
  add: (n) => set((state) => ({ notifications: [n, ...state.notifications] })),
  clear: () => set({ notifications: [] }),
}));