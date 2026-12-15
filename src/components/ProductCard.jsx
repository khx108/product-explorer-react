import { Link } from 'react-router';
import { useCart } from '../context/CartContext.jsx';

function formatPrice(price) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(Number(price) || 0);
}

export default function ProductCard({ product }) {
  const { dispatch } = useCart();
  const image = product.thumbnail || product.images?.[0];

  return (
    <article className="product-card">
      <Link to={`/product/${product.id}`} className="product-image-link" aria-label={`View ${product.title}`}>
        <div className="product-image-wrap">
          {product.discountPercentage > 0 && (
            <span className="discount-pill">-{Math.round(product.discountPercentage)}%</span>
          )}
          <img src={image} alt={product.title} loading="lazy" />
        </div>
      </Link>
      <div className="product-card-content">
        <div className="product-meta">
          <span>{product.category?.replaceAll('-', ' ')}</span>
          {product.rating && <span className="rating">★ {Number(product.rating).toFixed(1)}</span>}
        </div>
        <Link to={`/product/${product.id}`} className="product-title-link">
          <h3>{product.title}</h3>
        </Link>
        <div className="product-card-bottom">
          <strong>{formatPrice(product.price)}</strong>
          <button
            type="button"
            className="icon-button add-button"
            disabled={product.stock === 0}
            aria-label={`Add ${product.title} to cart`}
            onClick={() => dispatch({ type: 'ADD_TO_CART', payload: product })}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>
          </button>
        </div>
      </div>
    </article>
  );
}
