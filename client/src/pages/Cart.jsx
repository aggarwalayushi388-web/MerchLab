
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api, money } from '../api.js';
import { useStore } from '../store.jsx';

export default function Cart() {
  const { cart, quantity, clear, session } = useStore();

  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const navigate = useNavigate();

  const subtotal = cart.reduce(
    (total, product) => total + product.price * product.qty,
    0
  );

  async function checkout(e) {
    e.preventDefault();

    setBusy(true);
    setError('');

    const address = new FormData(e.currentTarget).get('address');

    try {
      await api('/orders', {
        method: 'POST',
        token: session.token,
        body: {
          address,
          items: cart.map(product => ({
            productId: product._id,
            qty: product.qty
          }))
        }
      });

      clear();
      navigate('/orders');
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="cart-page">

      {/* PAGE HEADING */}

      <div className="cart-heading">
        <div>
          <small>MERCHLAB / YOUR BAG</small>
          <h1>Shopping Cart</h1>
          <p>
            Review your selected products before checkout.
          </p>
        </div>

        <Link to="/shop" className="continue-shopping">
          ← Continue Shopping
        </Link>
      </div>

      {/* EMPTY CART */}

      {!cart.length ? (
        <div className="cart-empty">
          <div className="empty-cart-icon">🛍</div>

          <h2>Your cart is waiting</h2>

          <p>
            Looks like you haven't added anything to your bag yet.
          </p>

          <Link to="/shop" className="cart-shop-btn">
            Explore Collection →
          </Link>
        </div>
      ) : (

        <div className="cart-layout">

          {/* CART PRODUCTS */}

          <section className="cart-products">

            <div className="cart-products-heading">
              <h2>Your Items</h2>
              <span>{cart.length} Products</span>
            </div>

            {cart.map(product => (
              <article className="cart-item" key={product._id}>

                {/* IMAGE */}

                <div className="cart-product-image">
                  {product.image ? (
                    <img
                      src={product.image}
                      alt={product.name}
                    />
                  ) : (
                    <div className="placeholder">
                      {product.category || 'Product'}
                    </div>
                  )}
                </div>

                {/* DETAILS */}

                <div className="cart-product-details">

                  <small>{product.category}</small>

                  <h3>{product.name}</h3>

                  <p>
                    {product.description}
                  </p>

                  <strong className="cart-mobile-price">
                    {money(product.price * product.qty)}
                  </strong>

                  {/* QUANTITY */}

                  <div className="quantity-control">
                    <button
                      type="button"
                      aria-label="Decrease quantity"
                      disabled={product.qty <= 1}
                      onClick={() =>
                        quantity(product._id, product.qty - 1)
                      }
                    >
                      −
                    </button>

                    <span>{product.qty}</span>

                    <button
                      type="button"
                      aria-label="Increase quantity"
                      disabled={product.qty >= 10}
                      onClick={() =>
                        quantity(product._id, product.qty + 1)
                      }
                    >
                      +
                    </button>
                  </div>

                  <button
                    type="button"
                    className="remove-item"
                    onClick={() => quantity(product._id, 0)}
                  >
                    Remove item
                  </button>

                </div>

                {/* PRICE */}

                <strong className="cart-product-price">
                  {money(product.price * product.qty)}
                </strong>

              </article>
            ))}

          </section>

          {/* ORDER SUMMARY */}

          <aside className="order-summary">

            <h2>Order Summary</h2>

            <div className="summary-line">
              <span>Products</span>
              <span>{cart.reduce((s, p) => s + p.qty, 0)} items</span>
            </div>

            <div className="summary-line">
              <span>Subtotal</span>
              <strong>{money(subtotal)}</strong>
            </div>

            <div className="summary-line">
              <span>Shipping</span>
              <span>Calculated at checkout</span>
            </div>

            <div className="summary-divider" />

            <div className="summary-total">
              <span>Estimated Total</span>
              <strong>{money(subtotal)}</strong>
            </div>

            {/* CHECKOUT */}

            {session ? (
              <form onSubmit={checkout} className="checkout-form">

                <label htmlFor="shipping-address">
                  Delivery Address
                </label>

                <textarea
                  id="shipping-address"
                  name="address"
                  placeholder="Enter your complete delivery address..."
                  required
                  maxLength={500}
                />

                <div className="payment-note">
                  <span>✓</span>
                  Cash on Delivery
                </div>

                <button
                  type="submit"
                  className="checkout-btn"
                  disabled={busy || !cart.length}
                >
                  {busy ? 'Processing...' : 'Place Order →'}
                </button>

                <p className="checkout-note">
                  Final price is calculated by the server.
                </p>

              </form>
            ) : (
              <Link to="/account" className="checkout-btn sign-in-btn">
                Sign in to Checkout →
              </Link>
            )}

            {error && (
              <p role="alert">{error}</p>
            )}

          </aside>

        </div>
      )}

    </div>
  );
}
