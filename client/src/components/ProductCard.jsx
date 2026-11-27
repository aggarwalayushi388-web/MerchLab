
import { money } from '../api.js';
import { useStore } from '../store.jsx';

export default function ProductCard({ product }) {
  const { add } = useStore();

  return (
    <article className="panel product-card">

      {/* PRODUCT IMAGE */}

      <div className="product-image-wrap">
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            className="product-image"
            loading="lazy"
          />
        ) : (
          <div className="placeholder">
            {product.category || 'Product'}
          </div>
        )}
      </div>

      {/* PRODUCT DETAILS */}

      <div className="product-info">

        <small className="product-category">
          {product.category || 'COLLECTION'}
        </small>

        <h3>{product.name}</h3>

        <p>
          {product.description || 'Explore this product from our collection.'}
        </p>

        {/* PRICE */}

        <div className="product-bottom">
          <strong className="product-price">
            {money(product.price)}
          </strong>
        </div>

        {/* ADD TO CART */}

        <button
          className="add-cart-btn"
          onClick={() => add(product)}
        >
          Add to Cart <span>→</span>
        </button>

      </div>
    </article>
  );
}
