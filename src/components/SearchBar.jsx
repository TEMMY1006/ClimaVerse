
function SearchBar({
  search,
  setSearch,
  onSearch,
  loading,
}) {
  return (
    <form className="search-form" onSubmit={onSearch}>
      <div className="search-input">
        <span>🔍</span>
        <input
          type="text"
          placeholder="Search city, e.g. Lagos, London..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <button type="submit" disabled={loading}>
        {loading ? "Searching..." : "Search"}
      </button>
    </form>
  );
}

export default SearchBar;
