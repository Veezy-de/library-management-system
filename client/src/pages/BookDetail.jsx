import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { useReadingList } from '../context/ReadingListContext';

function BookDetail() {
  const { id } = useParams();

  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const { readingList, addBook, removeBook } = useReadingList();

  useEffect(() => {
    const fetchBook = async () => {
      try {
        setLoading(true);
        setError('');

        const response = await axios.get(
          `${import.meta.env.VITE_API_URL}/books/${id}`
        );

        setBook(response.data);
      } catch (err) {
        console.error('Error fetching book:', err);
        setError('Unable to load book details.');
      } finally {
        setLoading(false);
      }
    };

    fetchBook();
  }, [id]);

  if (loading) {
    return <p>Loading book details...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  if (!book) {
    return <p>Book not found.</p>;
  }

  const isAdded = readingList.some(
    (item) => item.id === book.id
  );

  const handleReadingList = () => {
    if (isAdded) {
      removeBook(book.id);
    } else {
      addBook(book);
    }
  };

  return (
    <main className="container">
      <h1>{book.title}</h1>

      <p><strong>Author:</strong> {book.author}</p>

      <p><strong>ISBN:</strong> {book.isbn}</p>

      <p><strong>Genre:</strong> {book.genre?.name || 'Unknown'}</p>

      <p>
        <strong>Published Year:</strong>{' '}
        {book.publishedYear || 'Not specified'}
      </p>

      <p>
        <strong>Total Copies:</strong> {book.totalCopies}
      </p>

      <p>
        <strong>Description:</strong>{' '}
        {book.description || 'No description available.'}
      </p>

      <button onClick={handleReadingList}>
        {isAdded ? 'Remove from Reading List' : 'Add to Reading List'}
      </button>

      <br />
      <br />

      <Link to="/">Back to Books</Link>
    </main>
  );
}

export default BookDetail;