export default function Filters({ search, setSearch, category, setCategory, sort, setSort, stockFilter, setStockFilter, clear }) {
  return (
    <div className="filters">
      <input placeholder="Search products" value={search} onChange={e => setSearch(e.target.value)} />
      <select value={category} onChange={e => setCategory(e.target.value)}>
        <option value="">All Categories</option>
        <option value="Electronics">Electronics</option>
        <option value="Clothing">Clothing</option>
      </select>
      <select value={stockFilter} onChange={e => setStockFilter(e.target.value)}>
        <option value="">All Stock</option>
        <option value="instock">In Stock Only</option>
        <option value="outofstock">Out of Stock</option>
      </select>
      <select value={sort} onChange={e => setSort(e.target.value)}>
        <option value="">Sort by Price</option>
        <option value="low">Low → High</option>
        <option value="high">High → Low</option>
      </select>
      <button onClick={clear}>Clear Filters</button>
    </div>
  );
}