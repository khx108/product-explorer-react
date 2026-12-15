/**
 * Reducers must be pure: they calculate and return new state without changing
 * the existing state or performing browser operations such as localStorage.
 */
export function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD_TO_CART': {
      const product = action.payload;
      const existingItem = state.find((item) => item.id === product.id);

      if (existingItem) {
        return state.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }

      return [...state, { ...product, quantity: 1 }];
    }

    case 'REMOVE_FROM_CART':
      return state.filter((item) => item.id !== action.payload);

    case 'UPDATE_QUANTITY': {
      const { id, quantity } = action.payload;
      const safeQuantity = Math.floor(Number(quantity));

      if (!Number.isFinite(safeQuantity) || safeQuantity <= 0) {
        return state.filter((item) => item.id !== id);
      }

      return state.map((item) =>
        item.id === id ? { ...item, quantity: safeQuantity } : item,
      );
    }

    case 'CLEAR_CART':
      return [];

    default:
      return state;
  }
}

/** Read and validate the cart before it becomes the reducer's initial state. */
export function getInitialCart() {
  try {
    const savedCart = window.localStorage.getItem('product-explorer-cart');
    if (!savedCart) return [];

    const parsedCart = JSON.parse(savedCart);
    if (!Array.isArray(parsedCart)) return [];

    return parsedCart.filter(
      (item) =>
        item &&
        Number.isFinite(Number(item.id)) &&
        Number.isFinite(Number(item.price)) &&
        Number.isFinite(Number(item.quantity)) &&
        Number(item.quantity) > 0,
    );
  } catch (error) {
    console.warn('The saved cart could not be restored:', error);
    return [];
  }
}
