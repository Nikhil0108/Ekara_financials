// // src/components/dashboard/DangerPointList.jsx
// import AlertBanner from '../ui/AlertBanner';

// export default function DangerPointList({ dangers = [] }) {
//   if (dangers.length === 0) {
//     return <p className="text-gray-500 text-sm">No immediate risks detected.</p>;
//   }

//   return (
//     <div>
//       {dangers.map((dp, i) => (
//         <AlertBanner key={i} type={dp.severity} message={dp.message} />
//       ))}
//     </div>
//   );
// }

// src/components/dashboard/DangerPointList.jsx
import AlertBanner from '../ui/AlertBanner';

export default function DangerPointList({ dangers = [] }) {
  const sanitizedDangers = Array.isArray(dangers) ? dangers : [];

  if (sanitizedDangers.length === 0) {
    return (
      <div className="p-3 bg-gray-50 rounded-md border border-gray-200">
        <p className="text-gray-500 text-sm">
          No immediate risks detected.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {sanitizedDangers.map((dp, i) => (
        <AlertBanner
          key={dp.id || i}
          type={dp.severity || 'info'}
          message={dp.message || 'Unknown risk detected.'}
        />
      ))}
    </div>
  );
}