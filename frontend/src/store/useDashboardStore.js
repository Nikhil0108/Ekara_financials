// src/store/useDashboardStore.js
import { create } from 'zustand';
import { fetchSummary, fetchRecommendations } from '../services/dashboardService';

export const useDashboardStore = create(async (set) => {
  const load = async () => {
    const summary = await fetchSummary();
    const recs = await fetchRecommendations();
    set({ ...summary, ...recs, loaded: true });
  };

  return { loaded: false, load };
});