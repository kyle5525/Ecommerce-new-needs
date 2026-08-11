import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <span className="logo-icon">🛍️</span>
          <span className="logo-text">ShopEasy</span>
          <p className="footer-tagline">Your one-stop shop for everything.</p>
        </div>
        <div className="footer-links">
          <h4>Quick Links</h4>
          <Link to="/">Home</Link>
          <Link to="/cart">Cart</Link>
          <Link to="/checkout">Checkout</Link>
        </div>
        <div className="footer-info">
          <h4>Contact</h4>
          <p>support@shopeasy.com</p>
          <p>+91 98765 43210</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2025 ShopEasy. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
