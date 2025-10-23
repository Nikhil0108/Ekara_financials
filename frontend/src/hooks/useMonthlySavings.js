// src/hooks/useMonthlySavings.js
import { useAuthStore } from '../store/useAuthStore';

export function useMonthlySavings() {
  const user = useAuthStore((s) => s.user);
  const income = user?.basicInfo?.monthlyIncome || 0;
  const expenses = Object.values(user?.monthlyExpenses || {}).reduce((a, b) => a + b, 0);
  return income - expenses;
}