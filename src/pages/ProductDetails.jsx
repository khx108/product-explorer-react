import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router';
import { getProductById } from '../services/productApi.js';
import { useCart } from '../context/CartContext.jsx';
import LoadingState from '../components/LoadingState.jsx';
import { ErrorState } from '../components/FeedbackState.jsx';

function formatPrice(price) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(Number(price) || 0);
}

export default function ProductDetails() {
  const { id } = useParams();
  const { dispatch } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedImage, setSelectedImage] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function loadProduct() {
      setLoading(true);
      setError('');
      setProduct(null);
      try {
        const data = await getProductById(id, controller.signal);
        setProduct(data);
        setSelectedImage(data.thumbnail || data.images?.[0] || '');
      } catch (requestError) {
        if (requestError.name !== 'AbortError') {
          setError(requestError.message || 'Unable to load this product.');
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    loadProduct();
    return () => controller.abort();
  }, [id]);

  if (loading) return <div className="container content-page"><LoadingState label="Loading product details..." /></div>;
  if (error) return <div className="container content-page"><ErrorState message={error} /></div>;
  if (!product) return null;

  const images = product.images?.length ? product.images : [product.thumbnail].filter(Boolean);

  return (
    <section className="container content-page">
      <Link to="/" className="back-link">← Back to collection</Link>
      <div className="product-detail-layout">
        <div className="detail-gallery">
          <div className="detail-main-image"><img src={selectedImage || product.thumbnail} alt={product.title} /></div>
          {images.length > 1 && (
            <div className="thumbnail-row">
              {images.map((image, index) => (
                <button
                  type="button"
                  className={selectedImage === image ? 'thumbnail-button selected' : 'thumbnail-button'}
                  key={`${image}-${index}`}
                  onClick={() => setSelectedImage(image)}
                  aria-label={`View product image ${index + 1}`}
                >
                  <img src={image} alt="" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="detail-copy">
          <span className="eyebrow">{product.category?.replaceAll('-', ' ')}</span>
          <h1>{product.title}</h1>
          <div className="detail-rating"><span>★ {Number(product.rating || 0).toFixed(1)}</span><span>·</span><span>{product.brand || 'Selected find'}</span></div>
          <p className="detail-price">{formatPrice(product.price)}</p>
          {product.discountPercentage > 0 && <p className="detail-discount">{Math.round(product.discountPercentage)}% discount</p>}
          <p className="detail-description">{product.description}</p>
          <div className="detail-facts">
            <div><span>Availability</span><strong>{product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}</strong></div>
            <div><span>Shipping</span><strong>{product.shippingInformation || 'Standard shipping'}</strong></div>
            <div><span>Returns</span><strong>{product.returnPolicy || 'See seller policy'}</strong></div>
          </div>
          <button
            type="button"
            className="button button-dark add-to-cart-button"
            disabled={product.stock === 0}
            onClick={() => dispatch({ type: 'ADD_TO_CART', payload: product })}
          >
            Add to bag <span aria-hidden="true">＋</span>
          </button>
          <p className="detail-note">Your bag is saved automatically on this device.</p>
        </div>
      </div>
    </section>
  );
}
