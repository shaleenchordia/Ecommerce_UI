export default function Cart({ cart, remove, update, close }) {
  const MAX_QUANTITY = 5;
  const totalItems = cart.reduce((s, i) => s + i.quantity, 0);
  const totalPrice = cart.reduce((s, i) => s + i.price * i.quantity, 0);
  return (
    <>
      <div className="cart-overlay" onClick={close}></div>
      <div className="cart">
        <div className="cart-header">
          <h3>Shopping Cart</h3>
          <button className="close-btn" onClick={close}>✕</button>
        </div>
        {!cart.length ? <p className="empty">Your cart is empty</p> : (
          <>
            <div className="cart-items">
              {cart.map(item => {
                const maxAllowed = Math.min(item.stock, MAX_QUANTITY);
                return (
                  <div key={item.id} className="cart-item">
                    <div className="item-info">
                      <strong>{item.name}</strong>
                      <span>₹{item.price}</span>
                    </div>
                    <div className="item-actions">
                      <div className="quantity-controls">
                        <button onClick={() => update(item.id, item.quantity - 1)} disabled={item.quantity <= 1}>−</button>
                        <span>{item.quantity}</span>
                        <button onClick={() => update(item.id, item.quantity + 1)} disabled={item.quantity >= maxAllowed}>+</button>
                      </div>
                      <button className="remove-btn" onClick={() => remove(item.id)}>Remove</button>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="cart-total">
              <p>Total Items: {totalItems}</p>
              <p className="total-price">Total: ₹{totalPrice}</p>
            </div>
          </>
        )}
      </div>
    </>
  );
}