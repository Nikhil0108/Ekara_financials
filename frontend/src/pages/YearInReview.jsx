// src/pages/YearInReview.jsx
import DashboardLayout from '../components/layout/DashboardLayout';
import { useFetch } from '../hooks/useFetch';
import { fetchYearStats } from '../services/dashboardService';

export default function YearInReview() {
  const { data, loading } = useFetch(fetchYearStats);

  if (loading) return <DashboardLayout><p>Loading yearly insights...</p></DashboardLayout>;

  return (
    <DashboardLayout>
      <div className="max-w-3xl mx-auto p-6">
        <h1 className="text-2xl font-bold mb-6">Year in Review: 2025</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="card">
            <h3>Biggest Expense</h3>
            <p className="text-xl">{data.biggestExpenseCategory?.category}</p>
            <p>₹{data.biggestExpenseCategory?.amount?.toLocaleString()}</p>
          </div>
          <div className="card">
            <h3>Annual Savings Rate</h3>
            <p className="text-xl">{data.annualSavingsRate?.toFixed(1)}%</p>
          </div>
          <div className="card">
            <h3>Top Spending Day</h3>
            <p className="text-xl">{data.topSpendingDay}</p>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}