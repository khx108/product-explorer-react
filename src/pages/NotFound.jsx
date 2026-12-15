import { Link } from 'react-router';

export default function NotFound() {
  return (
    <section className="container content-page not-found-page">
      <span className="eyebrow">404 / PAGE NOT FOUND</span>
      <h1>This page went<br /><em>exploring.</em></h1>
      <p>The page you requested does not exist.</p>
      <Link to="/" className="button button-dark">Back to collection</Link>
    </section>
  );
}
