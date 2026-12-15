function formatCategory(category) {
  return category
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

export default function CategoryFilter({ categories, value, onChange }) {
  return (
    <label className="category-field">
      <span className="sr-only">Filter by category</span>
      <select value={value} onChange={(event) => onChange(event.target.value)}>
        <option value="all">All categories</option>
        {categories.map((category) => (
          <option value={category} key={category}>{formatCategory(category)}</option>
        ))}
      </select>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
    </label>
  );
}
