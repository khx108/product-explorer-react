import { useCart } from '../context/CartContext.jsx';

function formatPrice(price) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(Number(price) || 0);
}

export default function CartItem({ item }) {
  const { dispatch } = useCart();

  function changeQuantity(nextQuantity) {
    dispatch({
      type: 'UPDATE_QUANTITY',
      payload: { id: item.id, quantity: nextQuantity },
    });
  }

  return (
    <article className="cart-item">
      <img className="cart-item-image" src={item.thumbnail || item.images?.[0]} alt={item.title} />
      <div className="cart-item-info">
        <span className="eyebrow">{item.category?.replaceAll('-', ' ')}</span>
        <h3>{item.title}</h3>
        <span className="cart-item-price">{formatPrice(item.price)} each</span>
        <button
          type="button"
          className="text-button remove-button"
          onClick={() => dispatch({ type: 'REMOVE_FROM_CART', payload: item.id })}
        >
          Remove
        </button>
      </div>
      <div className="quantity-control" aria-label={`Quantity for ${item.title}`}>
        <button type="button" onClick={() => changeQuantity(item.quantity - 1)} aria-label="Decrease quantity">−</button>
        <span aria-live="polite">{item.quantity}</span>
        <button type="button" onClick={() => changeQuantity(item.quantity + 1)} aria-label="Increase quantity">+</button>
      </div>
      <strong className="cart-line-total">{formatPrice(item.price * item.quantity)}</strong>
    </article>
  );
}
