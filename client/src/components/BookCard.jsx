import { Link } from 'react-router-dom';
import { useReadingList } from '../context/ReadingListContext';

function BookCard({ book }) {
  const { readingList, addBook, removeBook } = useReadingList();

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
    <article className="book-card">
      <h2>{book.title}</h2>

      <p>Author: {book.author}</p>

      <p>Genre: {book.genre?.name || 'Unknown'}</p>

      <Link to={`/books/${book.id}`}>
        View Details
      </Link>

      <button onClick={handleReadingList}>
        {isAdded ? 'Remove from Reading List' : 'Add to Reading List'}
      </button>
    </article>
  );
}

export default BookCard;