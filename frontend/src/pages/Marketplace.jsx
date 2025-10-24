// // src/pages/Marketplace.jsx
// import DashboardLayout from '../components/layout/DashboardLayout';
// import ProductCard from '../components/marketplace/ProductCard';
// import FilterSidebar from '../components/marketplace/FilterSidebar';
// import { useFetch } from '../hooks/useFetch';
// import { getProducts } from '../services/productService';
// import { useState } from 'react';

// export default function Marketplace() {
//   const { data: products = [], loading } = useFetch(getProducts);
//   const [filters, setFilters] = useState({ category: '' });

//   const filtered = filters.category
//     ? products.filter(p => p.category === filters.category)
//     : products;

//   return (
//     <DashboardLayout>
//       <div className="flex gap-6">
//         <aside className="w-64 flex-shrink-0">
//           <FilterSidebar filters={filters} setFilters={setFilters} />
//         </aside>
//         <main className="flex-1">
//           <h1 className="text-2xl font-bold mb-6">Financial Products for You</h1>
//           {loading ? (
//             <p>Loading products...</p>
//           ) : (
//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//               {filtered.map((p) => (
//                 <ProductCard key={p.id} product={p} />
//               ))}
//             </div>
//           )}
//         </main>
//       </div>
//     </DashboardLayout>
//   );
// }

// src/pages/Marketplace.jsx
import DashboardLayout from '../components/layout/DashboardLayout';
import ProductCard from '../components/marketplace/ProductCard';
import FilterSidebar from '../components/marketplace/FilterSidebar';
import { useFetch } from '../hooks/useFetch';
import { getProducts } from '../services/productService';
import { useState } from 'react';

export default function Marketplace() {
  const { data, loading, error } = useFetch(getProducts);
  const [filters, setFilters] = useState({ category: '' });

  // Always ensure products is an array
  const products = Array.isArray(data) ? data : [];

  const filtered = filters.category
    ? products.filter(p => p.category === filters.category)
    : products;

  return (
    <DashboardLayout>
      <div className="flex gap-6">
        <aside className="w-64 flex-shrink-0">
          <FilterSidebar filters={filters} setFilters={setFilters} />
        </aside>

        <main className="flex-1">
          <h1 className="text-2xl font-bold mb-6">Financial Products for You</h1>

          {loading && <p>Loading products...</p>}

          {error && (
            <p className="text-red-600">
              Failed to load products: {error.message || 'Unknown error'}
            </p>
          )}

          {!loading && !error && filtered.length === 0 && (
            <p>No products found.</p>
          )}

          {!loading && !error && filtered.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </main>
      </div>
    </DashboardLayout>
  );
}