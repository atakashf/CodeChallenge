export default function Filters({
  categories,
  filteredSubCategories,
  filteredBrands,
  category,
  subcategory,
  brand,
  updateParam,
  resetFilters,
}) {
  return (
    <div className="flex gap-4 mb-6">
      <select name="category" value={category} onChange={(e) => updateParam("category", e.target.value)} className="border p-2">
        <option value="">Select Category</option>
        {categories.map((c) => (
          <option key={c.id} value={c.id}>{c.name}</option>
        ))}
      </select>
 <select name="subcategory" value={subcategory} disabled={!category} onChange={(e) => updateParam("subcategory", e.target.value)} className="border p-2">
        <option value="">Select Subcategory</option>
        {filteredSubCategories.map((s) => (
          <option key={s.id} value={s.id}>{s.name}</option>
        ))}
      </select>

      <select name="brand" value={brand} disabled={!subcategory} onChange={(e) => updateParam("brand", e.target.value)} className="border p-2">
        <option value="">Select Brand</option>
        {filteredBrands.map((b) => (
          <option key={b.id} value={b.id}>{b.name}</option>
        ))}
      </select>

      <button onClick={resetFilters} className="bg-red-500 text-white px-4 py-2">Reset Filter</button>
    </div>
  );
}