import { useEffect, useMemo, useState } from 'react';
import ProductCard from '../components/ProductCard.jsx';
import SearchBar from '../components/SearchBar.jsx';
import CategoryFilter from '../components/CategoryFilter.jsx';
import LoadingState from '../components/LoadingState.jsx';
import { EmptyState, ErrorState } from '../components/FeedbackState.jsx';
import useDebounce from '../hooks/useDebounce.js';
import { getProducts } from '../services/productApi.js';

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const debouncedSearch = useDebounce(search, 500);

  async function loadProducts(signal) {
    setLoading(true);
    setError('');

    try {
      const data = await getProducts(signal);
      setProducts(data);
    } catch (requestError) {
      if (requestError.name !== 'AbortError') {
        setError(requestError.message || 'Unable to load products. Check your internet connection.');
      }
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }

  useEffect(() => {
    const controller = new AbortController();
    loadProducts(controller.signal);
    return () => controller.abort();
  }, []);

  const categories = useMemo(
    () => [...new Set(products.map((product) => product.category).filter(Boolean))].sort(),
    [products],
  );

  const filteredProducts = useMemo(() => {
    const normalizedSearch = debouncedSearch.trim().toLowerCase();

    return products.filter((product) => {
      const matchesSearch =
        !normalizedSearch ||
        product.title?.toLowerCase().includes(normalizedSearch) ||
        product.description?.toLowerCase().includes(normalizedSearch) ||
        product.brand?.toLowerCase().includes(normalizedSearch);
      const matchesCategory = category === 'all' || product.category === category;
      return matchesSearch && matchesCategory;
    });
  }, [products, debouncedSearch, category]);

  return (
    <>
      <section className="hero-section">
        <div className="container hero-inner">
          <div className="hero-copy">
            <span className="eyebrow hero-eyebrow"><span className="eyebrow-line" /> THE EVERYDAY EDIT</span>
            <h1>Find your next<br /><em>favourite</em> thing.</h1>
            <p>Thoughtful picks for your everyday life. Explore a curated world of tech, style, and home essentials.</p>
            <a href="#catalogue" className="button button-light">Explore collection <span aria-hidden="true">↘</span></a>
          </div>
          <div className="hero-art" aria-label="Featured product collection">
            <div className="hero-orbit orbit-one" />
            <div className="hero-orbit orbit-two" />
            <div className="hero-art-label">OBJECTS<br />OF INTEREST</div>
            <div className="hero-art-card hero-art-card-one"><span>01 / TECH</span><strong>Good things<br />work better.</strong><div className="art-device device-phone" /></div>
            <div className="hero-art-card hero-art-card-two"><span>02 / LIVING</span><div className="art-device device-watch" /></div>
          </div>
        </div>
        <div className="hero-bottom container"><span>DISCOVER SOMETHING NEW</span><span>SCROLL TO EXPLORE ↓</span></div>
      </section>

      <section className="catalogue-section container" id="catalogue">
        <div className="section-heading">
          <div>
            <span className="eyebrow">THE COLLECTION</span>
            <h2>Explore products<span className="brand-dot">.</span></h2>
          </div>
          <p>Useful things, interesting finds.<br />One place to explore them all.</p>
        </div>

        <div className="catalogue-toolbar">
          <SearchBar value={search} onChange={setSearch} />
          <CategoryFilter categories={categories} value={category} onChange={setCategory} />
        </div>

        <div className="results-row">
          <span>{loading ? 'Loading collection' : `${filteredProducts.length} products`}</span>
          {(search || category !== 'all') && (
            <button type="button" className="text-button" onClick={() => { setSearch(''); setCategory('all'); }}>
              Clear filters ×
            </button>
          )}
        </div>

        {loading ? (
          <LoadingState label="Gathering the collection..." />
        ) : error ? (
          <ErrorState message={error} onRetry={() => {
            const controller = new AbortController();
            loadProducts(controller.signal);
          }} />
        ) : filteredProducts.length > 0 ? (
          <div className="product-grid">
            {filteredProducts.map((product) => <ProductCard key={product.id} product={product} />)}
          </div>
        ) : (
          <EmptyState
            title="No matching products"
            message="Try another search term or choose a different category."
            action={<button type="button" className="button button-dark" onClick={() => { setSearch(''); setCategory('all'); }}>Show all products</button>}
          />
        )}
      </section>
    </>
  );
}
