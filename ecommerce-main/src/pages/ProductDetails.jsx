import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { fetchProductById } from "../services/productApi";
import { useCart } from "../context/CartContext";

const StarRating = ({ rating }) => {
  const stars = Math.round(rating);
  return (
    <div className="star-rating large">
      {[1, 2, 3, 4, 5].map((s) => (
        <span key={s} className={s <= stars ? "star filled" : "star"}>
          ★
        </span>
      ))}
      <span className="rating-num">({rating.toFixed(1)} / 5)</span>
    </div>
  );
};

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    setLoading(true);
    fetchProductById(id)
      .then((data) => {
        setProduct(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  const handleAddToCart = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  if (loading)
    return (
      <div className="loading-screen">
        <div className="spinner"></div>
        <p>Loading product...</p>
      </div>
    );

  if (!product)
    return (
      <div className="error-screen">
        <p>Product not found.</p>
      </div>
    );

  const images = product.images && product.images.length > 0
    ? product.images
    : [product.thumbnail];

  return (
    <main className="product-details-page">
      <div className="container">
        <button className="back-btn" onClick={() => navigate(-1)} id="back-btn">
          ← Back
        </button>

        <div className="product-details-grid">
          {/* Images */}
          <div className="product-images">
            <div className="main-image-wrap">
              <img
                src={images[selectedImage]}
                alt={product.title}
                className="main-image"
                id="product-main-image"
              />
            </div>
            {images.length > 1 && (
              <div className="image-thumbnails">
                {images.map((img, i) => (
                  <img
                    key={i}
                    src={img}
                    alt={`${product.title} ${i + 1}`}
                    className={`thumb ${selectedImage === i ? "active" : ""}`}
                    onClick={() => setSelectedImage(i)}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div className="product-info">
            <span className="detail-category">{product.category}</span>
            <h1 className="detail-title">{product.title}</h1>
            <StarRating rating={product.rating} />
            <p className="detail-description">{product.description}</p>

            <div className="detail-meta">
              <div className="meta-item">
                <span className="meta-label">Stock</span>
                <span className={`meta-val ${product.stock < 10 ? "low-stock" : ""}`}>
                  {product.stock > 0 ? `${product.stock} available` : "Out of Stock"}
                </span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Brand</span>
                <span className="meta-val">{product.brand || "—"}</span>
              </div>
            </div>

            <div className="detail-price-row">
              <span className="detail-price">₹{(product.price * 83).toFixed(0)}</span>
              <span className="detail-discount">{product.discountPercentage?.toFixed(0)}% OFF</span>
            </div>

            <button
              className={`btn-primary ${added ? "btn-success" : ""}`}
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              id="add-to-cart-detail"
            >
              {added ? "✓ Added to Cart!" : "🛒 Add to Cart"}
            </button>
          </div>
        </div>
      </div>
    </main>
  );
};

export default ProductDetails;
