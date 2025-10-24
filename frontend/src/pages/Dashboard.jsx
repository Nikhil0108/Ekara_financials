// // // src/pages/Dashboard.jsx
// // import DashboardLayout from '../components/layout/DashboardLayout';
// // import NetWorthCard from '../components/dashboard/NetWorthCard';
// // import FinancialScore from '../components/dashboard/FinancialScore';
// // import DangerPointList from '../components/dashboard/DangerPointList';
// // import RecommendationFeed from '../components/dashboard/RecommendationFeed';
// // import { useDashboardStore } from '../store/useDashboardStore';
// // import { useEffect } from 'react';

// // export default function Dashboard() {
// //   const { load, netWorth, financialHealthScore, dangerPoints, recommendations } = useDashboardStore();

// //   useEffect(() => {
// //     load();
// //   }, [load]);

// //   return (
// //     <DashboardLayout>
// //       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
// //         <NetWorthCard value={netWorth} />
// //         <FinancialScore score={financialHealthScore} />
// //         <div className="col-span-2">
// //           <h2 className="text-lg font-semibold mb-2">⚠️ Risks</h2>
// //           <DangerPointList dangers={dangerPoints} />
// //         </div>
// //       </div>

// //       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
// //         <div>
// //           <h2 className="text-lg font-semibold mb-2">💡 Recommendations</h2>
// //           <RecommendationFeed recommendations={recommendations} />
// //         </div>
// //         <div>
// //           <h2 className="text-lg font-semibold mb-2">Year in Review</h2>
// //           <p className="text-gray-600">Coming soon.</p>
// //         </div>
// //       </div>
// //     </DashboardLayout>
// //   );
// // }


// import { useEffect } from 'react';
// import DashboardLayout from '../components/layout/DashboardLayout';
// import NetWorthCard from '../components/dashboard/NetWorthCard';
// import FinancialScore from '../components/dashboard/FinancialScore';
// import DangerPointList from '../components/dashboard/DangerPointList';
// import RecommendationFeed from '../components/dashboard/RecommendationFeed';
// import { useDashboardStore } from '../store/useDashboardStore';

// export default function Dashboard() {
//   const {
//     load,
//     netWorth,
//     financialHealthScore,
//     dangerPoints,
//     recommendations,
//     loaded,
//   } = useDashboardStore();

//   // Load data once when the component mounts
//   useEffect(() => {
//     load();
//   }, [load]);

//   if (!loaded) {
//     return (
//       <DashboardLayout>
//         <p className="text-gray-500">Loading dashboard data...</p>
//       </DashboardLayout>
//     );
//   }

//   return (
//     <DashboardLayout>
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
//         <NetWorthCard value={netWorth} />
//         <FinancialScore score={financialHealthScore} />
//         <div className="col-span-2">
//           <h2 className="text-lg font-semibold mb-2">⚠️ Risks</h2>
//           <DangerPointList dangers={dangerPoints} />
//         </div>
//       </div>

//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//         <div>
//           <h2 className="text-lg font-semibold mb-2">💡 Recommendations</h2>
//           <RecommendationFeed recommendations={recommendations} />
//         </div>
//         <div>
//           <h2 className="text-lg font-semibold mb-2">📆 Year in Review</h2>
//           <p className="text-gray-600">Coming soon.</p>
//         </div>
//       </div>
//     </DashboardLayout>
//   );
// }


import { useEffect } from 'react';
import DashboardLayout from '../components/layout/DashboardLayout';
import NetWorthCard from '../components/dashboard/NetWorthCard';
import FinancialScore from '../components/dashboard/FinancialScore';
import DangerPointList from '../components/dashboard/DangerPointList';
import RecommendationFeed from '../components/dashboard/RecommendationFeed';
import { useDashboardStore } from '../store/useDashboardStore';

export default function Dashboard() {
  const {
    load,
    netWorth,
    financialHealthScore,
    dangerPoints,
    recommendations,
    yearStats,
    loaded,
    error,
  } = useDashboardStore();

  // Load data once when component mounts
  useEffect(() => {
    load();
  }, [load]);

  // Error state
  if (error) {
    return (
      <DashboardLayout>
        <p className="text-red-600 font-medium">
          ❌ Failed to load dashboard data: {error}
        </p>
      </DashboardLayout>
    );
  }

  // Loading state (skeleton)
  if (!loaded) {
    return (
      <DashboardLayout>
        <div className="animate-pulse space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="h-24 bg-gray-200 rounded"></div>
            <div className="h-24 bg-gray-200 rounded"></div>
            <div className="h-24 bg-gray-200 rounded col-span-2"></div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="h-48 bg-gray-200 rounded"></div>
            <div className="h-48 bg-gray-200 rounded"></div>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  // Render loaded dashboard data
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
          <h2 className="text-lg font-semibold mb-2">📆 Year in Review</h2>
          {yearStats ? (
            <p className="text-gray-700">
              {/* Example placeholder for year stats */}
              Your total savings this year: {yearStats.totalSavings ?? 'N/A'}
            </p>
          ) : (
            <p className="text-gray-600">Coming soon.</p>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}