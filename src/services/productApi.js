const API_BASE_URL = 'https://dummyjson.com';

/** Fetch the complete product catalogue from DummyJSON. */
export async function getProducts(signal) {
  const response = await fetch(`${API_BASE_URL}/products?limit=0`, { signal });

  if (!response.ok) {
    throw new Error(`Unable to load products (HTTP ${response.status}).`);
  }

  const data = await response.json();
  return Array.isArray(data.products) ? data.products : [];
}

/** Fetch one product using the ID supplied by the dynamic route. */
export async function getProductById(id, signal) {
  const response = await fetch(`${API_BASE_URL}/products/${encodeURIComponent(id)}`, {
    signal,
  });

  if (!response.ok) {
    if (response.status === 404) {
      throw new Error('This product could not be found.');
    }
    throw new Error(`Unable to load this product (HTTP ${response.status}).`);
  }

  return response.json();
}
