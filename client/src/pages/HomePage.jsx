import { useState, useEffect } from 'react';
import axios from 'axios';

import BookGrid from '../components/BookGrid';
import SearchBar from '../components/SearchBar';

function HomePage() {
  const [search, setSearch] = useState('');
  const [genreId, setGenreId] = useState('');
  const [genres, setGenres] = useState([]);

  useEffect(() => {
    axios
      .get(`${import.meta.env.VITE_API_URL}/genres`)
      .then((response) => {
        setGenres(response.data);
      })
      .catch((error) => {
        console.error('Error fetching genres:', error);
      });
  }, []);

  return (
    <main className="container">
      <header>
        <h1>Library Management System</h1>
        <p>Discover and explore our book collection.</p>
      </header>

      <section className="filters">
        <SearchBar onSearch={setSearch} />

        <select
          value={genreId}
          onChange={(event) => setGenreId(event.target.value)}
        >
          <option value="">All Genres</option>

          {genres.map((genre) => (
            <option key={genre.id} value={genre.id}>
              {genre.name}
            </option>
          ))}
        </select>
      </section>

      <BookGrid search={search} genreId={genreId} />
    </main>
  );
}

export default HomePage;
