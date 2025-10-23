// src/components/dashboard/NetWorthCard.jsx
import Card from '../ui/Card';

export default function NetWorthCard({ value }) {
  return (
    <Card title="Net Worth">
      <p className="text-2xl font-bold text-green-600">
        ₹{value?.toLocaleString() || '0'}
      </p>
      <p className="text-sm text-gray-500">Total assets minus liabilities</p>
    </Card>
  );
}