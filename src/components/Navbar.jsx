import { Link, NavLink } from 'react-router';
import { useCart } from '../context/CartContext.jsx';

export default function Navbar() {
  const { totalItems } = useCart();

  return (
    <header className="site-header">
      <div className="container nav-inner">
        <Link className="brand" to="/" aria-label="Northstar home">
          <span className="brand-mark">N</span>
          <span>northstar<span className="brand-dot">.</span></span>
        </Link>

        <nav className="main-nav" aria-label="Main navigation">
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            Discover
          </NavLink>
          <NavLink to="/cart" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            Shopping bag
          </NavLink>
        </nav>

        <Link to="/cart" className="cart-nav-button" aria-label={`Shopping cart with ${totalItems} items`}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h2l2.1 10.1a2 2 0 0 0 2 1.6h8.7a2 2 0 0 0 1.9-1.4L21 8H6"/><circle cx="10" cy="20" r="1"/><circle cx="18" cy="20" r="1"/></svg>
          <span>Bag</span>
          <span className="cart-count">{totalItems}</span>
        </Link>
      </div>
    </header>
  );
}
