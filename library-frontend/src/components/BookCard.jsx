const BookCard = ({ book, showDelete, onDelete }) => {
  return (
    <div className="book-card">
      <img src={book.image} alt={book.title} />
      <h3>{book.title}</h3>
      <p>{book.price}</p>

      {showDelete && (
        <button onClick={() => onDelete(book._id)}>Delete</button>
      )}

      <a href={book.url} target="_blank">
        View
      </a>
    </div>
  );
};

export default BookCard;
