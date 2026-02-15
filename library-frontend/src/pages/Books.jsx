import { useEffect, useState } from "react";
import { getBooks, deleteBook } from "../services/bookService";
import BookCard from "../components/BookCard";

const Books = () => {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    loadBooks();
  }, []);

  const loadBooks = async () => {
    const res = await getBooks();
    setBooks(res.data);
  };

  const handleDelete = async (id) => {
    await deleteBook(id);
    setBooks(books.filter((b) => b._id !== id));
  };

  return (
    <div className="container">
      <h2>Manage Books</h2>
      <div className="books-grid">
        {books.map((book) => (
          <BookCard
            key={book._id}
            book={book}
            showDelete={true}
            onDelete={handleDelete}
          />
        ))}
      </div>
    </div>
  );
};

export default Books;
