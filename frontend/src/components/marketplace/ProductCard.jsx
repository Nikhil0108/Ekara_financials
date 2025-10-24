// // src/components/marketplace/ProductCard.jsx
// import { useAuthStore } from '../../store/useAuthStore';
// import api from '../../services/productService';

// export default function ProductCard({ product }) {
//   const { user } = useAuthStore();

//   const handleInterest = async () => {
//     await api.captureLead(product.name, user.city === "Bangalore");
//     alert("Interest recorded! Someone will contact you soon.");
//   };

//   return (
//     <div className="card space-y-2">
//       <h3 className="font-semibold">{product.name}</h3>
//       <p className="text-sm text-gray-600">{product.provider}</p>
//       <p className="text-xs">{product.description}</p>
//       {product.discountCity?.[user.basicInfo?.city] && (
//         <span className="text-green-600 text-sm">
//           🎯 {Math.round(product.discountCity[user.basicInfo.city] * 100)}% OFF for {user.basicInfo.city}!
//         </span>
//       )}
//       <button onClick={handleInterest} className="btn btn-outline mt-2">
//         I'm Interested
//       </button>
//     </div>
//   );
// }
import { useAuthStore } from '../../store/useAuthStore';
import { captureLead } from '../../services/productService';

export default function ProductCard({ product }) {
  const { user } = useAuthStore();

  const handleInterest = async () => {
    try {
      // Check discount for city
      const userCity = user?.basicInfo?.city || user?.city;
      const hasDiscount = userCity === 'Bangalore';

      await captureLead(product.name, hasDiscount);
      alert('✅  Interest recorded! Someone from our team will contact you soon.');
    } catch (err) {
      console.error('❌ Error capturing interest:', err);
      alert('Something went wrong while submitting interest.');
    }
  };

  const userCity = user?.basicInfo?.city || user?.city;
  const discountForCity = product.discountCity?.[userCity];

  return (
    <div className="border rounded-lg p-4 shadow-sm hover:shadow-md transition space-y-2 bg-white">
      <h3 className="font-semibold text-lg">{product.name}</h3>
      <p className="text-gray-600 text-sm">{product.provider}</p>
      <p className="text-xs text-gray-500">{product.description}</p>

      {discountForCity && (
        <span className="block text-green-600 text-sm font-medium">
          🎯 {Math.round(discountForCity * 100)}% OFF for {userCity}!
        </span>
      )}

      <button
        onClick={handleInterest}
        className="btn btn-outline mt-3 text-sm bg-blue-500 text-white px-3 py-1.5 rounded hover:bg-blue-600"
      >
        I'm Interested
      </button>
    </div>
  );
}