import { useState } from "react";
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

const getDeliveryCharge = (subtotal) => {
  if (subtotal >= 2000) return 0;
  if (subtotal >= 1000) return 150;
  return 100;
};

const Checkout = () => {
  const { cart, subtotal, clearCart } = useCart();
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  });
  const [errors, setErrors] = useState({});
  const [orderPlaced, setOrderPlaced] = useState(false);

  const gst = subtotal * 0.18;
  const delivery = getDeliveryCharge(subtotal);
  const grandTotal = subtotal + gst + delivery;

  const validate = () => {
    const errs = {};
    if (!form.fullName.trim()) errs.fullName = "Full name is required";
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email))
      errs.email = "Valid email is required";
    if (!form.phone.trim() || !/^\d{10}$/.test(form.phone))
      errs.phone = "Valid 10-digit phone number is required";
    if (!form.address.trim()) errs.address = "Address is required";
    if (!form.city.trim()) errs.city = "City is required";
    if (!form.state.trim()) errs.state = "State is required";
    if (!form.pincode.trim() || !/^\d{6}$/.test(form.pincode))
      errs.pincode = "Valid 6-digit pincode is required";
    return errs;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    clearCart();
    setOrderPlaced(true);
  };

  if (cart.length === 0 && !orderPlaced)
    return (
      <main className="checkout-page">
        <div className="container">
          <div className="empty-state">
            <span className="empty-icon">🛒</span>
            <h2>No items to checkout</h2>
            <Link to="/" className="btn-primary">
              Go Shopping
            </Link>
          </div>
        </div>
      </main>
    );

  if (orderPlaced)
    return (
      <main className="checkout-page">
        <div className="container">
          <div className="success-screen" id="order-success">
            <div className="success-icon">🎉</div>
            <h2>Order Placed Successfully!</h2>
            <p>
              Thank you for shopping with ShopEasy. Your order has been placed
              and will be delivered soon.
            </p>
            <Link to="/" className="btn-primary" id="back-to-home">
              Continue Shopping
            </Link>
          </div>
        </div>
      </main>
    );

  return (
    <main className="checkout-page">
      <div className="container">
        <h1 className="page-title">Checkout</h1>
        <div className="checkout-layout">
          {/* Form */}
          <form
            className="checkout-form"
            onSubmit={handleSubmit}
            id="checkout-form"
            noValidate
          >
            <h3 className="form-section-title">Delivery Information</h3>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="fullName">Full Name *</label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  placeholder="John Doe"
                  value={form.fullName}
                  onChange={handleChange}
                  className={errors.fullName ? "input-error" : ""}
                />
                {errors.fullName && (
                  <span className="error-msg">{errors.fullName}</span>
                )}
              </div>
              <div className="form-group">
                <label htmlFor="email">Email Address *</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="john@example.com"
                  value={form.email}
                  onChange={handleChange}
                  className={errors.email ? "input-error" : ""}
                />
                {errors.email && (
                  <span className="error-msg">{errors.email}</span>
                )}
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="phone">Phone Number *</label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="9876543210"
                  value={form.phone}
                  onChange={handleChange}
                  className={errors.phone ? "input-error" : ""}
                />
                {errors.phone && (
                  <span className="error-msg">{errors.phone}</span>
                )}
              </div>
              <div className="form-group">
                <label htmlFor="pincode">Pincode *</label>
                <input
                  id="pincode"
                  name="pincode"
                  type="text"
                  placeholder="400001"
                  value={form.pincode}
                  onChange={handleChange}
                  className={errors.pincode ? "input-error" : ""}
                />
                {errors.pincode && (
                  <span className="error-msg">{errors.pincode}</span>
                )}
              </div>
            </div>

            <div className="form-group full-width">
              <label htmlFor="address">Address *</label>
              <textarea
                id="address"
                name="address"
                placeholder="House No., Street, Area"
                rows={3}
                value={form.address}
                onChange={handleChange}
                className={errors.address ? "input-error" : ""}
              />
              {errors.address && (
                <span className="error-msg">{errors.address}</span>
              )}
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="city">City *</label>
                <input
                  id="city"
                  name="city"
                  type="text"
                  placeholder="Mumbai"
                  value={form.city}
                  onChange={handleChange}
                  className={errors.city ? "input-error" : ""}
                />
                {errors.city && (
                  <span className="error-msg">{errors.city}</span>
                )}
              </div>
              <div className="form-group">
                <label htmlFor="state">State *</label>
                <input
                  id="state"
                  name="state"
                  type="text"
                  placeholder="Maharashtra"
                  value={form.state}
                  onChange={handleChange}
                  className={errors.state ? "input-error" : ""}
                />
                {errors.state && (
                  <span className="error-msg">{errors.state}</span>
                )}
              </div>
            </div>

            <button
              type="submit"
              className="btn-primary place-order-btn"
              id="place-order-btn"
            >
              🎯 Place Order
            </button>
          </form>

          {/* Order Summary */}
          <div className="order-summary-box">
            <h3>Order Summary</h3>
            <div className="summary-items">
              {cart.map((item) => (
                <div className="summary-item" key={item.id}>
                  <img src={item.thumbnail} alt={item.title} />
                  <span className="summary-item-name">
                    {item.title}{" "}
                    <small>×{item.quantity}</small>
                  </span>
                  <span className="summary-item-price">
                    ₹{(item.price * 83 * item.quantity).toFixed(0)}
                  </span>
                </div>
              ))}
            </div>

            <div className="summary-divider" />

            <div className="summary-row">
              <span>Subtotal</span>
              <span>₹{subtotal.toFixed(0)}</span>
            </div>
            <div className="summary-row">
              <span>GST (18%)</span>
              <span>₹{gst.toFixed(0)}</span>
            </div>
            <div className="summary-row">
              <span>Delivery Charges</span>
              <span>
                {delivery === 0 ? (
                  <span className="free-delivery">FREE</span>
                ) : (
                  `₹${delivery}`
                )}
              </span>
            </div>
            {delivery === 0 && (
              <p className="free-delivery-note">
                🎉 You get free delivery!
              </p>
            )}
            {delivery > 0 && subtotal < 2000 && (
              <p className="delivery-hint">
                Add ₹{(2000 - subtotal).toFixed(0)} more for FREE delivery
              </p>
            )}

            <div className="summary-divider" />
            <div className="summary-row grand-total">
              <span>Grand Total</span>
              <span>₹{grandTotal.toFixed(0)}</span>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Checkout;
