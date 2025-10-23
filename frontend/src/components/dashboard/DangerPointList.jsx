// src/components/dashboard/DangerPointList.jsx
import AlertBanner from '../ui/AlertBanner';

export default function DangerPointList({ dangers = [] }) {
  if (dangers.length === 0) {
    return <p className="text-gray-500 text-sm">No immediate risks detected.</p>;
  }

  return (
    <div>
      {dangers.map((dp, i) => (
        <AlertBanner key={i} type={dp.severity} message={dp.message} />
      ))}
    </div>
  );
}