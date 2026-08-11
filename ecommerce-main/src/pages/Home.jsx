import { useState, useEffect, useMemo } from "react";
import { fetchAllProducts } from "../services/productApi";
import ProductCard from "../components/ProductCard";

const Home = ({ searchQuery }) => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchAllProducts()
      .then((data) => {
        setProducts(data);
        const cats = ["all", ...new Set(data.map((p) => p.category))];
        setCategories(cats);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchSearch = p.title
        .toLowerCase()
        .includes((searchQuery || "").toLowerCase());
      const matchCat =
        selectedCategory === "all" || p.category === selectedCategory;
      return matchSearch && matchCat;
    });
  }, [products, searchQuery, selectedCategory]);

  if (loading)
    return (
      <div className="loading-screen">
        <div className="spinner"></div>
        <p>Loading products...</p>
      </div>
    );

  if (error)
    return (
      <div className="error-screen">
        <p>⚠️ {error}</p>
      </div>
    );

  return (
    <main className="home-page">
      {/* Hero */}
      <section className="hero">
        <div className="hero-content">
          <h1>Discover Amazing Products</h1>
          <p>Shop the latest trends with unbeatable prices</p>
        </div>
      </section>

      {/* Categories */}
      <section className="categories-section">
        <div className="container">
          <h2 className="section-title">Browse by Category</h2>
          <div className="categories-scroll" id="category-filter">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`category-btn ${selectedCategory === cat ? "active" : ""}`}
                onClick={() => setSelectedCategory(cat)}
                id={`cat-${cat.replace(/\s+/g, "-")}`}
              >
                {cat === "all" ? "🏪 All" : cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="products-section">
        <div className="container">
          <div className="products-header">
            <h2 className="section-title">
              {selectedCategory === "all" ? "All Products" : selectedCategory}
            </h2>
            <span className="results-count">{filtered.length} products</span>
          </div>

          {filtered.length === 0 ? (
            <div className="no-results">
              <p>😕 No products found for your search.</p>
            </div>
          ) : (
            <div className="products-grid" id="products-grid">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
};

export default Home;
