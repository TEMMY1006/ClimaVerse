
function SearchBar({ search, setSearch, onSearch, loading }) {
  return (
    <form className="search-form" onSubmit={onSearch}>
      <span className="search-icon">⌕</span>

      <input
        type="text"
        placeholder="Search for a city..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <button type="submit" disabled={loading}>
        {loading ? "Searching..." : "Search"}
      </button>
    </form>
  );
}

export default SearchBar;
