// src/components/marketplace/ProductCard.jsx
import { useAuthStore } from '../../store/useAuthStore';
import api from '../../services/productService';

export default function ProductCard({ product }) {
  const { user } = useAuthStore();

  const handleInterest = async () => {
    await api.captureLead(product.name, user.city === "Bangalore");
    alert("Interest recorded! Someone will contact you soon.");
  };

  return (
    <div className="card space-y-2">
      <h3 className="font-semibold">{product.name}</h3>
      <p className="text-sm text-gray-600">{product.provider}</p>
      <p className="text-xs">{product.description}</p>
      {product.discountCity?.[user.basicInfo?.city] && (
        <span className="text-green-600 text-sm">
          🎯 {Math.round(product.discountCity[user.basicInfo.city] * 100)}% OFF for {user.basicInfo.city}!
        </span>
      )}
      <button onClick={handleInterest} className="btn btn-outline mt-2">
        I'm Interested
      </button>
    </div>
  );
}