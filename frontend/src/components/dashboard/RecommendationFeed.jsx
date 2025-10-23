// src/components/dashboard/RecommendationFeed.jsx
export default function RecommendationFeed({ recommendations = [] }) {
  if (recommendations.length === 0) {
    return <p className="text-gray-500 text-sm">No recommendations yet.</p>;
  }

  return (
    <ul className="space-y-3">
      {recommendations.map((rec, i) => (
        <li key={i} className="p-3 border rounded bg-white">
          <strong>{rec.title}</strong>
          <p className="text-sm text-gray-600">{rec.desc || rec.description}</p>
          {rec.provider && <span className="text-xs text-blue-600">{rec.provider}</span>}
        </li>
      ))}
    </ul>
  );
}