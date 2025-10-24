// // // src/services/dashboardService.js
// // import apiClient from './apiClient';

// // export const fetchSummary = async () => {
// //   const res = await apiClient.get('/dashboard/summary');
// //   return res.data;
// // };

// // export const fetchYearStats = async () => {
// //   const res = await apiClient.get('/dashboard/year-stats');
// //   return res.data;
// // };

// // export const fetchRecommendations = async () => {
// //   const res = await apiClient.get('/recommendations');
// //   return res.data;
// // };


// import apiClient from './apiClient';

// // Fetches summary info (net worth, score, risks, etc.)
// export const fetchSummary = async () => {
//   const res = await apiClient.get('/dashboard/summary');
//   return res.data;
// };

// // Fetches yearly stats
// export const fetchYearStats = async () => {
//   const res = await apiClient.get('/dashboard/year-stats');
//   return res.data;
// };

// // Fetches recommendations
// export const fetchRecommendations = async () => {
//   const res = await apiClient.get('/recommendations');
//   return res.data;
// };

import apiClient from './apiClient';

// Fetches summary info (net worth, score, risks, etc.)
export const fetchSummary = async () => {
  const res = await apiClient.get('/dashboard/summary');
  return res.data;
};

// Fetches yearly stats
export const fetchYearStats = async () => {
  const res = await apiClient.get('/dashboard/year-stats');
  return res.data;
};

// Fetches recommendations
export const fetchRecommendations = async () => {
  const res = await apiClient.get('/recommendations');
  return res.data;
};