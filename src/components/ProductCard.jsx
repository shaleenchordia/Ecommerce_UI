import React from "react";

const ProductCard = React.memo(({ product, onAdd }) => {
  const outOfStock = product.stock === 0;
  const maxOrderable = Math.min(product.stock, 5);
  return (
    <div className="card">
      <h3>{product.name}</h3>
      <p>₹{product.price}</p>
      <p>{product.category}</p>
      <p className={outOfStock ? "out-of-stock" : "in-stock"}>
        {outOfStock ? "Out of stock" : `In stock (max ${maxOrderable} per order)`}
      </p>
      <button disabled={outOfStock} onClick={() => onAdd(product)}>Add to Cart</button>
    </div>
  );
});

export default ProductCard;