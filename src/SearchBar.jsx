export default function SearchBar({ searchQuery, onSearchQuery }) {
  return (
    <form className="search-bar-form">
      <input
        type="search"
        placeholder="🔍 Search shipments by reference, destination, or carrier..."
        className="search-bar"
        value={searchQuery}
        onChange={(e) => onSearchQuery(e.target.value)}
      />
    </form>
  );
}
