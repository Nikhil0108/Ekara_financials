// src/components/marketplace/FilterSidebar.jsx
export default function FilterSidebar({ filters, setFilters }) {
  return (
    <div className="card">
      <h3 className="font-medium mb-4">Filters</h3>
      <div className="space-y-4">
        <div>
          <label>Category</label>
          {['Loan', 'Insurance', 'Investment'].map(cat => (
            <label key={cat} className="block text-sm">
              <input
                type="radio"
                name="category"
                value={cat}
                checked={filters.category === cat}
                onChange={e => setFilters({ ...filters, category: e.target.value })}
              /> {cat}
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}