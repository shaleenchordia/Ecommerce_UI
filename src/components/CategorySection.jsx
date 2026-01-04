import { useRef } from "react";

export default function CategorySection({ category, products, addToCart }) {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = 300;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="category-section">
      <div className="category-header">
        <h2>{category}</h2>
        <div className="scroll-btns">
          <button onClick={() => scroll('left')}>←</button>
          <button onClick={() => scroll('right')}>→</button>
        </div>
      </div>
      <div className="horizontal-scroll" ref={scrollRef}>
        {products.map(p => {
          const maxOrderable = Math.min(p.stock, 5);
          return (
            <div key={p.id} className="card">
              <h3>{p.name}</h3>
              <p>₹{p.price}</p>
              <p>{p.category}</p>
              <p className={p.stock === 0 ? "out-of-stock" : "in-stock"}>
                {p.stock === 0 ? "Out of stock" : `In stock (max ${maxOrderable} per order)`}
              </p>
              <button disabled={p.stock === 0} onClick={() => addToCart(p)}>Add to Cart</button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
