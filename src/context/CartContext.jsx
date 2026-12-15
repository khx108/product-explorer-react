import { createContext, useContext, useEffect, useMemo, useReducer } from 'react';
import { cartReducer, getInitialCart } from './cartReducer.js';

const CartContext = createContext(null);
const STORAGE_KEY = 'product-explorer-cart';

export function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, undefined, getInitialCart);

  // Persist every cart update. Persistence stays outside the pure reducer.
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch (error) {
      console.warn('The cart could not be saved in localStorage:', error);
    }
  }, [cart]);

  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
  const subtotal = cart.reduce(
    (total, item) => total + Number(item.price) * item.quantity,
    0,
  );

  const value = useMemo(
    () => ({ cart, dispatch, totalItems, subtotal }),
    [cart, totalItems, subtotal],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error('useCart must be used inside a CartProvider.');
  }

  return context;
}
