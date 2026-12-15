export default function SearchBar({ value, onChange }) {
  return (
    <label className="search-field">
      <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 5 5"/></svg>
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search products, brands, and more"
        aria-label="Search products"
      />
    </label>
  );
}
