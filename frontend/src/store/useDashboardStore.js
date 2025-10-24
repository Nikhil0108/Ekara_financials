// // // src/store/useDashboardStore.js
// // import { create } from 'zustand';
// // import { fetchSummary, fetchRecommendations } from '../services/dashboardService';

// // export const useDashboardStore = create(async (set) => {
// //   const load = async () => {
// //     const summary = await fetchSummary();
// //     const recs = await fetchRecommendations();
// //     set({ ...summary, ...recs, loaded: true });
// //   };

// //   return { loaded: false, load };
// // });

// import { create } from 'zustand';
// import {
//   fetchSummary,
//   fetchYearStats,
//   fetchRecommendations,
// } from '../services/dashboardService';

// export const useDashboardStore = create((set) => ({
//   // Initial state
//   loaded: false,
//   netWorth: 0,
//   financialHealthScore: 0,
//   dangerPoints: [],
//   recommendations: [],
//   yearStats: null,

//   // Async action to load all dashboard data
//   load: async () => {
//     try {
//       const [summary, yearStats, recs] = await Promise.all([
//         fetchSummary(),
//         fetchYearStats(),
//         fetchRecommendations(),
//       ]);

//       set({
//         ...summary,            // expects { netWorth, financialHealthScore, dangerPoints, ... }
//         yearStats,
//         ...recs,               // expects { recommendations }
//         loaded: true,
//       });
//     } catch (error) {
//       console.error('[Dashboard Store] Failed to load data:', error);
//       set({ loaded: false });
//     }
//   },
// }));

import { create } from 'zustand';
import {
  fetchSummary,
  fetchYearStats,
  fetchRecommendations,
} from '../services/dashboardService';

export const useDashboardStore = create((set) => ({
  // Initial state
  loaded: false,
  error: null,
  netWorth: 0,
  financialHealthScore: 0,
  dangerPoints: [],
  recommendations: [],
  yearStats: null,

  // Async action to load all dashboard data
  load: async () => {
    set({ loaded: false, error: null }); // Reset before loading
    try {
      const [summary, yearStats, recs] = await Promise.all([
        fetchSummary(),
        fetchYearStats(),
        fetchRecommendations(),
      ]);

      // Expect structure:
      // summary: { netWorth, financialHealthScore, dangerPoints }
      // yearStats: { ... }  recommendations: { recommendations: [] }

      set({
        ...summary,
        yearStats,
        ...recs,
        loaded: true,
        error: null,
      });
    } catch (error) {
      console.error('[Dashboard Store] Failed to load data:', error);
      const message =
        error?.response?.data?.message || error.message || 'Unknown error';
      set({ loaded: true, error: message });
    }
  },
}));