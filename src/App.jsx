import { useMemo, useState, useEffect } from "react";
import { useCart } from "./hooks/useCart";
import Filters from "./components/Filters";
import ProductGrid from "./components/ProductGrid";
import Cart from "./components/Cart";
import CategorySection from "./components/CategorySection";
import Notification from "./components/Notification";

export default function App() {
  const { cart, addToCart, removeFromCart, updateQuantity } = useCart();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("");
  const [stockFilter, setStockFilter] = useState("");
  const [showCart, setShowCart] = useState(false);
  const [notification, setNotification] = useState(null);

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type });
  };

  const handleAddToCart = (product) => {
    addToCart(product);
    showNotification(`${product.name} added to cart`, 'success');
  };

  const handleRemoveFromCart = (id) => {
    const item = cart.find(item => item.id === id);
    removeFromCart(id);
    if (item) showNotification(`${item.name} removed from cart`, 'error');
  };

  useEffect(() => {
    fetch("https://fakestoreapi.com/products?limit=18")
      .then(res => res.json())
      .then(data => {
        const mapped = data.map((p, idx) => ({
          id: p.id,
          name: p.title,
          price: Math.round(p.price * 80),
          category: p.category === "men's clothing" || p.category === "women's clothing" ? "Clothing" : "Electronics",
          stock: idx % 5 === 0 ? 0 : Math.floor(Math.random() * 20) + 1
        }));
        setProducts(mapped);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const filteredProducts = useMemo(() => {
    let result = [...products];
    if (search) result = result.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));
    if (category) result = result.filter(p => p.category === category);
    if (stockFilter === "instock") result = result.filter(p => p.stock > 0);
    if (stockFilter === "outofstock") result = result.filter(p => p.stock === 0);
    if (sort === "low") result.sort((a, b) => a.price - b.price);
    if (sort === "high") result.sort((a, b) => b.price - a.price);
    result.sort((a, b) => (a.stock === 0 ? 1 : 0) - (b.stock === 0 ? 1 : 0));
    return result;
  }, [products, search, category, stockFilter, sort]);

  const productsByCategory = useMemo(() => {
    const grouped = {};
    filteredProducts.forEach(p => {
      if (!grouped[p.category]) grouped[p.category] = [];
      grouped[p.category].push(p);
    });
    return grouped;
  }, [filteredProducts]);

  const totalItems = cart.reduce((s, i) => s + i.quantity, 0);

  return (
    <div className="container">
      <header>
        <h1>Shop</h1>
        <button className="cart-btn" onClick={() => setShowCart(!showCart)}>
           Cart ({totalItems})
        </button>
      </header>
      <Filters
        search={search}
        setSearch={setSearch}
        category={category}
        setCategory={setCategory}
        sort={sort}
        setSort={setSort}
        stockFilter={stockFilter}
        setStockFilter={setStockFilter}
        clear={() => { setSearch(""); setCategory(""); setSort(""); setStockFilter(""); }}
      />
      {loading ? <p className="loading">Loading products...</p> : (
        category ? <ProductGrid products={filteredProducts} addToCart={handleAddToCart} /> : (
          Object.entries(productsByCategory).map(([cat, items]) => (
            <CategorySection key={cat} category={cat} products={items} addToCart={handleAddToCart} />
          ))
        )
      )}
      {showCart && <Cart cart={cart} remove={handleRemoveFromCart} update={updateQuantity} close={() => setShowCart(false)} />}
      {notification && <Notification message={notification.message} type={notification.type} onClose={() => setNotification(null)} />}
    </div>
  );
}