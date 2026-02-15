import { useEffect, useState } from "react";
import { getBooks } from "../services/bookService";
import BookCard from "../components/BookCard";
import Loader from "../components/Loader";

const Home = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      const res = await getBooks();
      setBooks(res.data);
    } catch (error) {
      console.error("Error fetching books");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="home-hero">
        <h1>Library Management System</h1>
        <p>Browse Our Collection</p>
      </div>

      <h2>Browse Books</h2>

      {loading ? (
        <Loader />
      ) : (
        <div className="books-grid">
          {books.map((book) => (
            <BookCard key={book.isbn13 || book._id} book={book} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
