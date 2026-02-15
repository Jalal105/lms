import api from "./api";

export const getBooks = () => api.get("/api/books");
export const addBook = (data) => api.post("/api/books", data);
export const deleteBook = (id) => api.delete(`/api/books/${id}`);
