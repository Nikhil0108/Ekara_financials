// src/services/financialService.js
import apiClient from './apiClient';

export const createExpense = async (data) => {
  const res = await apiClient.post('/expenses', data);
  return res.data;
};

export const getExpenses = async () => {
  const res = await apiClient.get('/expenses');
  return res.data;
};

export const createAsset = async (data) => {
  const res = await apiClient.post('/user/assets', data);
  return res.data;
};

export const createLiability = async (data) => {
  const res = await apiClient.post('/user/liabilities', data);
  return res.data;
};

export const createGoal = async (data) => {
  const res = await apiClient.post('/goals', data);
  return res.data;
};

export const createBill = async (data) => {
  const res = await apiClient.post('/bills', data);
  return res.data;
};