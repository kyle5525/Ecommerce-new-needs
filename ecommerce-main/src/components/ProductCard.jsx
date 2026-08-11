import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

const StarRating = ({ rating }) => {
  const stars = Math.round(rating);
  return (
    <div className="star-rating">
      {[1, 2, 3, 4, 5].map((s) => (
        <span key={s} className={s <= stars ? "star filled" : "star"}>
          ★
        </span>
      ))}
      <span className="rating-num">({rating.toFixed(1)})</span>
    </div>
  );
};

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  const handleAdd = (e) => {
    e.preventDefault();
    addToCart(product);
  };

  return (
    <Link to={`/product/${product.id}`} className="product-card" id={`product-${product.id}`}>
      <div className="card-image-wrap">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="card-image"
          loading="lazy"
        />
        <span className="card-category-badge">{product.category}</span>
      </div>
      <div className="card-body">
        <h3 className="card-title">{product.title}</h3>
        <StarRating rating={product.rating} />
        <div className="card-footer">
          <span className="card-price">
            ₹{(product.price * 83).toFixed(0)}
          </span>
          <button
            className="btn-add-cart"
            onClick={handleAdd}
            id={`add-cart-${product.id}`}
          >
            + Cart
          </button>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
