import { Link } from 'react-router';
import CartItem from '../components/CartItem.jsx';
import { EmptyState } from '../components/FeedbackState.jsx';
import { useCart } from '../context/CartContext.jsx';

function formatPrice(price) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(Number(price) || 0);
}

export default function Cart() {
  const { cart, totalItems, subtotal, dispatch } = useCart();

  return (
    <section className="container content-page cart-page">
      <div className="section-heading cart-heading">
        <div>
          <span className="eyebrow">YOUR SELECTION</span>
          <h1>Your bag<span className="brand-dot">.</span></h1>
        </div>
        <span className="cart-heading-count">{totalItems} {totalItems === 1 ? 'item' : 'items'}</span>
      </div>

      {cart.length === 0 ? (
        <EmptyState
          title="Your bag is taking a break"
          message="Explore the collection and add something you like."
          action={<Link to="/" className="button button-dark">Explore products</Link>}
        />
      ) : (
        <div className="cart-layout">
          <div className="cart-items-list">
            <div className="cart-list-heading"><span>PRODUCT</span><span>QUANTITY</span><span>TOTAL</span></div>
            {cart.map((item) => <CartItem key={item.id} item={item} />)}
            <button type="button" className="text-button clear-cart-button" onClick={() => dispatch({ type: 'CLEAR_CART' })}>
              Clear bag
            </button>
          </div>

          <aside className="order-summary">
            <span className="eyebrow">ORDER SUMMARY</span>
            <h2>Details</h2>
            <div className="summary-line"><span>Items ({totalItems})</span><strong>{formatPrice(subtotal)}</strong></div>
            <div className="summary-line"><span>Shipping</span><strong>Calculated later</strong></div>
            <div className="summary-divider" />
            <div className="summary-total"><span>Subtotal</span><strong>{formatPrice(subtotal)}</strong></div>
            <p className="summary-note">This assignment demonstrates cart management only. No payment or checkout service is connected.</p>
            <Link to="/" className="button button-dark continue-button">Continue exploring <span aria-hidden="true">→</span></Link>
          </aside>
        </div>
      )}
    </section>
  );
}
