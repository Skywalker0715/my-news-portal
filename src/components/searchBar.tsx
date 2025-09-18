import { useState } from 'react';

interface SearchBarProps {
  onSearch: (query: string) => void;
}

const SearchBar = ({ onSearch }: SearchBarProps) => {
  const [query, setQuery] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
  };

  const handleSearch = () => {
    onSearch(query);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      onSearch(query);
    }
  };

  return (
      <div className="flex items-center border border-gray-300 rounded-md overflow-hidden w-2/3 my-2 mx-auto">
      <input
        type="text"
        value={query}
        onChange={handleInputChange}
        onKeyDown={handleKeyDown}
        placeholder="Cari disini..."
        className="flex-grow px-3 py-1.5 focus:outline-none"
      />
      <button
        onClick={handleSearch}
        className="bg-blue-500 text-white px-3  py-2  rounded-r hover:bg-blue-700 transition-colors"
        aria-label="Search"
      >
        🔍
      </button>
    </div>
  );
};

export default SearchBar;
