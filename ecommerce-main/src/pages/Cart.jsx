import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, subtotal } = useCart();

  if (cart.length === 0)
    return (
      <main className="cart-page empty-cart">
        <div className="container">
          <div className="empty-state">
            <span className="empty-icon">🛒</span>
            <h2>Your cart is empty</h2>
            <p>Add some products to get started!</p>
            <Link to="/" className="btn-primary" id="continue-shopping">
              Continue Shopping
            </Link>
          </div>
        </div>
      </main>
    );

  return (
    <main className="cart-page">
      <div className="container">
        <h1 className="page-title">Shopping Cart</h1>

        <div className="cart-layout">
          {/* Cart Items */}
          <div className="cart-items">
            {cart.map((item) => (
              <div className="cart-item" key={item.id} id={`cart-item-${item.id}`}>
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="cart-item-image"
                />
                <div className="cart-item-info">
                  <Link to={`/product/${item.id}`} className="cart-item-title">
                    {item.title}
                  </Link>
                  <span className="cart-item-category">{item.category}</span>
                  <span className="cart-item-price">
                    ₹{(item.price * 83).toFixed(0)} each
                  </span>
                </div>
                <div className="cart-item-controls">
                  <button
                    className="qty-btn"
                    onClick={() => updateQuantity(item.id, -1)}
                    id={`dec-${item.id}`}
                  >
                    −
                  </button>
                  <span className="qty-display">{item.quantity}</span>
                  <button
                    className="qty-btn"
                    onClick={() => updateQuantity(item.id, 1)}
                    id={`inc-${item.id}`}
                  >
                    +
                  </button>
                </div>
                <div className="cart-item-subtotal">
                  <span>₹{(item.price * 83 * item.quantity).toFixed(0)}</span>
                  <button
                    className="remove-btn"
                    onClick={() => removeFromCart(item.id)}
                    id={`remove-${item.id}`}
                  >
                    🗑 Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Cart Summary */}
          <div className="cart-summary">
            <h3>Order Summary</h3>
            <div className="summary-row">
              <span>Items ({cart.reduce((a, i) => a + i.quantity, 0)})</span>
              <span>₹{subtotal.toFixed(0)}</span>
            </div>
            <div className="summary-divider" />
            <div className="summary-row total">
              <span>Subtotal</span>
              <span>₹{subtotal.toFixed(0)}</span>
            </div>
            <Link to="/checkout" className="btn-primary checkout-btn" id="proceed-checkout">
              Proceed to Checkout →
            </Link>
            <Link to="/" className="btn-outline" id="continue-shopping-cart">
              ← Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Cart;
