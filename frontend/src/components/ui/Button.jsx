// src/components/ui/Button.jsx
export default function Button({ children, onClick, variant = "primary", type = "button", disabled = false, className = "" }) {
  const base = "btn";
  const variants = {
    primary: "btn-primary",
    outline: "btn-outline",
    success: "bg-green-600 hover:bg-green-700 text-white",
    danger: "bg-red-600 hover:bg-red-700 text-white",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${base} ${variants[variant]} ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}
    >
      {children}
    </button>
  );
}