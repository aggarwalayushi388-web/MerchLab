
import { useEffect, useState } from 'react';
import { api } from '../api.js';
import ProductCard from '../components/ProductCard.jsx';

export default function Shop() {
  const [products, setProducts] = useState([]);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    api('/products')
      .then(data => {
        if (active) setProducts(data);
      })
      .catch(e => {
        if (active) setError(e.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const categories = [
    'All',
    ...new Set(
      products.map(p => p.category).filter(Boolean)
    )
  ];

  const filtered = products.filter(product => {
    const searchText = `
      ${product.name || ''}
      ${product.category || ''}
      ${product.description || ''}
    `.toLowerCase();

    const matchesSearch = searchText.includes(
      query.trim().toLowerCase()
    );

    const matchesCategory =
      category === 'All' || product.category === category;

    return matchesSearch && matchesCategory;
  });

  const scrollToProducts = () => {
    document.getElementById('collection')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  };

  const clearFilters = () => {
    setQuery('');
    setCategory('All');
  };

  return (
    <>
      {/* HERO SECTION */}

      <section className="hero">
        <small>PREMIUM MERCHANDISE</small>

        <h1>
          Everyday essentials.
          <br />
          Better style.
        </h1>

        <p>
          Explore products designed for your routine.
        </p>

        <button
          className="shop-now"
          onClick={scrollToProducts}
        >
          Shop Now →
        </button>
      </section>

      {/* SEARCH BAR */}

      <div className="search-wrap">
        <span className="search-icon">⌕</span>

        <input
          type="search"
          aria-label="Search products"
          placeholder="Search products or categories..."
          value={query}
          onChange={e => setQuery(e.target.value)}
        />
      </div>

      {/* CATEGORIES */}

      <section>
        <div className="section-heading">
          <div>
            <h2>Explore Categories</h2>
            <p>Find something that fits your lifestyle.</p>
          </div>
        </div>

        <div className="category-list">
          {categories.map((item, index) => (
            <button
              key={item}
              type="button"
              className={`category-chip ${
                category === item ? 'active' : ''
              }`}
              onClick={() => setCategory(item)}
            >
              {index === 0 ? '✦ ' : '◇ '}
              {item}
            </button>
          ))}
        </div>
      </section>

      {/* PRODUCT COLLECTION */}

      <section id="collection">
        <div className="section-heading">
          <div>
            <h2>Our Collection</h2>
            <p>
              Discover trending products, handpicked for you.
            </p>
          </div>

          <span>{filtered.length} Products</span>
        </div>

        {loading && (
          <p className="loading-text">
            Loading collection...
          </p>
        )}

        {error && (
          <div role="alert">
            {error}
            <button onClick={() => window.location.reload()}>
              Retry
            </button>
          </div>
        )}

        {!loading && !error && filtered.length === 0 && (
          <div className="empty-state">
            <h3>No products found</h3>
            <p>Try another search or category.</p>

            <button onClick={clearFilters}>
              Clear Filters
            </button>
          </div>
        )}

        {!loading && !error && filtered.length > 0 && (
          <div className="grid">
            {filtered.map(product => (
              <ProductCard
                key={product._id}
                product={product}
              />
            ))}
          </div>
        )}
      </section>
    </>
  );
}
