import ProductCard from "./ProductCard";

export default function ProductGrid({ products, addToCart }) {
  if (!products.length) return <p className="loading">No products found</p>;
  return (
    <div className="grid">
      {products.map(p => <ProductCard key={p.id} product={p} onAdd={addToCart} />)}
    </div>
  );
}