
function SearchBar({ city, setCity, onSearch, loading }) {
  function handleSubmit(e) {
    e.preventDefault();

    if (city.trim()) {
      onSearch(city.trim());
    }
  }

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Search for a city..."
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />

      <button type="submit" disabled={loading}>
        {loading ? "Searching..." : "Search"}
      </button>
    </form>
  );
}

export default SearchBar;
