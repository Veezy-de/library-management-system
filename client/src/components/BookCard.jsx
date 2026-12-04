import { Link } from 'react-router-dom';

function BookCard({ book }) {
  return (
    <article className="book-card">
      <h2>{book.title}</h2>

      <p>Author: {book.author}</p>

      <p>Genre: {book.genre?.name || 'Unknown'}</p>

      <Link to={`/books/${book.id}`}>
        View Details
      </Link>
    </article>
  );
}

export default BookCard;