// src/components/dashboard/FinancialScore.jsx
import Card from '../ui/Card';

export default function FinancialScore({ score }) {
  const getColor = (s) => {
    if (s >= 7) return "text-green-600";
    if (s >= 5) return "text-yellow-600";
    return "text-red-600";
  };

  return (
    <Card title="Financial Health Score">
      <p className={`text-2xl font-bold ${getColor(score)}`}>
        {score?.toFixed(1) || '0'} / 10
      </p>
    </Card>
  );
}