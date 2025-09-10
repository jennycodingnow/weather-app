import { useState } from "react";

const SearchBar = ({ onSearch }) => {
    const [query, setQuery] = useState("");

    const handleInputChange = (e) => {
        setQuery(e.target.value);
    };

    const handleSearch = () => {
        const trimmedQuery = query.trim();
        if (trimmedQuery.length < 2 || trimmedQuery.length > 50) {
            alert("City name must be 2 to 50 characters.");
            return;
        }
        if (onSearch && trimmedQuery) {
            onSearch(trimmedQuery);
            setQuery("");
        }
    };

    return (
        <div className="search-bar">
            <input
                type="text"
                value={query}
                onChange={handleInputChange}
                placeholder="Enter city name"
            />
            <button
                onClick={handleSearch}
                disabled={query.trim().length < 2 || query.trim().length > 50}
            >
                Search
            </button>
        </div>
    );
};

export default SearchBar;
