import { useEffect, useState } from "react";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null); 

  useEffect(() => {
    async function fetchProducts() {
      try {
        const res = await fetch("/api/products"); 

        if (!res.ok) {
          throw new Error(`Request failed with status ${res.status}`);
        }

        const data = await res.json();            
        setProducts(data.items || []);            
      } catch (err) {
        console.error(err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, []);

  if (loading) return <h2>Loading products...</h2>;
  if (error) return <h2>Something went wrong: {error}</h2>;
  if (!products.length) return <h2>No products found.</h2>;

  const formatPrice = (cents) =>
    cents == null ? "—" : `$${(cents / 100).toFixed(2)}`;

  const closePreview = () => setSelectedProduct(null);

  return (
    <main className="products-page">
      <h1 className="products-title">Products page</h1>

      <div className="products-grid">
        {products.map((p) => (
          <article
            key={p.id}
            className="product-card"
            onClick={() => setSelectedProduct(p)}
          >
            <div className="product-card-inner">
              <div className="product-card-frame">
                {/* 🔹 IMAGE FROM DB (image_url) */}
                {p.image_url && (
                  <img
                    src={p.image_url}
                    alt={p.name}
                    className="product-card-image"
                    loading="lazy"
                  />
                )}
              </div>

              <div className="product-card-body">
                <div className="product-card-header-row">
                  <h2 className="product-card-name">{p.name}</h2>
                  <span className="product-card-hp">
                    {p.hp ?? "HP?"} HP
                  </span>
                </div>

                <p className="product-card-description">{p.description}</p>

                <div className="product-card-meta">
                  <span
                    className={`product-type-pill product-type-${p.product_type}`}
                  >
                    {p.product_type}
                  </span>
                  <span className="product-rarity-pill">
                    {p.rarity || "starter"}
                  </span>
                </div>

                <div className="product-card-footer">
                  <span className="product-price">
                    {formatPrice(p.price_cents)}
                  </span>
                  <button
                    type="button"
                    className="product-preview-btn"
                    onClick={(e) => {
                      e.stopPropagation(); // don’t re-trigger card click
                      setSelectedProduct(p);
                    }}
                  >
                    Preview
                  </button>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* ===== Preview Modal (also uses image_url) ===== */}
      {selectedProduct && (
        <div className="preview-backdrop" onClick={closePreview}>
          <div
            className="preview-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="preview-close"
              onClick={closePreview}
            >
              ✕
            </button>

            <div className="preview-image-col">
              <div className="preview-card-frame">
                <img
                  src={selectedProduct.image_url}   // 🔹 IMAGE FROM DB
                  alt={selectedProduct.name}
                  className="preview-card-image"
                />
              </div>
            </div>

            <div className="preview-info-col">
              <h2 className="preview-title">{selectedProduct.name}</h2>
              <p className="preview-subtitle">
                {selectedProduct.description}
              </p>

              <div className="preview-pill-row">
                <span
                  className={`product-type-pill product-type-${selectedProduct.product_type}`}
                >
                  {selectedProduct.product_type}
                </span>
                <span className="product-rarity-pill">
                  {selectedProduct.rarity || "starter"}
                </span>
                <span className="preview-price">
                  {formatPrice(selectedProduct.price_cents)}
                </span>
              </div>

              <div className="preview-stats">
                <div className="preview-stat">
                  <span className="preview-stat-label">HP</span>
                  <span className="preview-stat-value">
                    {selectedProduct.hp ?? "?"}
                  </span>
                </div>
                <div className="preview-stat">
                  <span className="preview-stat-label">Attack</span>
                  <span className="preview-stat-value">
                    {selectedProduct.attack ?? "?"}
                  </span>
                </div>
                <div className="preview-stat">
                  <span className="preview-stat-label">Defense</span>
                  <span className="preview-stat-value">
                    {selectedProduct.defense ?? "?"}
                  </span>
                </div>
              </div>

              <button type="button" className="preview-cta">
                Add to Collection
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
