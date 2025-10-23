// src/components/ui/AlertBanner.jsx
export default function AlertBanner({ type = "info", message }) {
  const styles = {
    info: "bg-blue-50 text-blue-800 border-blue-200",
    warning: "bg-yellow-50 text-yellow-800 border-yellow-200",
    critical: "bg-red-50 text-red-800 border-red-200",
    success: "bg-green-50 text-green-800 border-green-200"
  };

  return (
    <div className={`p-3 border-l-4 rounded my-3 ${styles[type]}`}>
      <p className="text-sm">{message}</p>
    </div>
  );
}