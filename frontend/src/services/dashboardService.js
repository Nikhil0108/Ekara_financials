// src/services/dashboardService.js
import apiClient from './apiClient';

export const fetchSummary = async () => {
  const res = await apiClient.get('/dashboard/summary');
  return res.data;
};

export const fetchYearStats = async () => {
  const res = await apiClient.get('/dashboard/year-stats');
  return res.data;
};

export const fetchRecommendations = async () => {
  const res = await apiClient.get('/recommendations');
  return res.data;
};