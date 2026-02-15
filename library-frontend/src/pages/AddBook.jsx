import { useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

const AddBook = () => {
  const [form, setForm] = useState({
    title: "",
    author: "",
    category: "",
  });
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await api.post("/api/books", form);
      navigate("/books");
    } catch (err) {
      setError(err?.response?.data?.message || "Could not add book. Try again.");
    }
  };

  return (
    <section className="container auth-section">
      <form className="panel auth-panel" onSubmit={handleSubmit}>
        <h2>Add New Book</h2>
        <p className="muted">Fill details to add a book into your collection.</p>
        <input
          placeholder="Title"
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />
        <input
          placeholder="Author"
          onChange={(e) => setForm({ ...form, author: e.target.value })}
        />
        <input
          placeholder="Category"
          onChange={(e) => setForm({ ...form, category: e.target.value })}
        />
        {error ? <p className="error-text">{error}</p> : null}
        <button className="btn btn-primary" type="submit">
          Add Book
        </button>
      </form>
    </section>
  );
};

export default AddBook;
