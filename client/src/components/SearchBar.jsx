import { useState, useEffect } from 'react';

function SearchBar({ onSearch }) {
  const [input, setInput] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => {
      onSearch(input);
    }, 400);

    // Clear the previous timer when the user types again
    return () => clearTimeout(timer);
  }, [input, onSearch]);

  return (
    <input
      type="text"
      placeholder="Search books by title or author..."
      value={input}
      onChange={(event) => setInput(event.target.value)}
    />
  );
}

export default SearchBar;
