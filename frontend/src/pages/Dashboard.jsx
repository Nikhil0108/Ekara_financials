// src/pages/Dashboard.jsx
import DashboardLayout from '../components/layout/DashboardLayout';
import NetWorthCard from '../components/dashboard/NetWorthCard';
import FinancialScore from '../components/dashboard/FinancialScore';
import DangerPointList from '../components/dashboard/DangerPointList';
import RecommendationFeed from '../components/dashboard/RecommendationFeed';
import { useDashboardStore } from '../store/useDashboardStore';
import { useEffect } from 'react';

export default function Dashboard() {
  const { load, netWorth, financialHealthScore, dangerPoints, recommendations } = useDashboardStore();

  useEffect(() => {
    load();
  }, [load]);

  return (
    <DashboardLayout>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <NetWorthCard value={netWorth} />
        <FinancialScore score={financialHealthScore} />
        <div className="col-span-2">
          <h2 className="text-lg font-semibold mb-2">⚠️ Risks</h2>
          <DangerPointList dangers={dangerPoints} />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
          <h2 className="text-lg font-semibold mb-2">💡 Recommendations</h2>
          <RecommendationFeed recommendations={recommendations} />
        </div>
        <div>
          <h2 className="text-lg font-semibold mb-2">Year in Review</h2>
          <p className="text-gray-600">Coming soon.</p>
        </div>
      </div>
    </DashboardLayout>
  );
}