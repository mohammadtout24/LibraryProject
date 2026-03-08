import React, { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchBooks,
  fetchBooksByCategory,
  borrowBook,
  addBook,
  updateBook,
  deleteBook,
} from "./booksSlice";

function BooksPage() {
  const dispatch = useDispatch();

  const { items, loading, error, actionError } = useSelector(
    (state) => state.books
  );
  const { role } = useSelector((state) => state.auth);

  const [selectedCategory, setSelectedCategory] = useState("");
  const [search, setSearch] = useState("");
  const [allCategories, setAllCategories] = useState([]);

  const [form, setForm] = useState({
    title: "",
    author: "",
    category: "",
    available: true,
  });

  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    dispatch(fetchBooks());
  }, [dispatch]);

  // Keep a stable list of categories
  useEffect(() => {
    if (items.length > 0) {
      const categoriesFromBooks = [...new Set(items.map((book) => book.category))];
      setAllCategories((prev) => {
        const merged = [...new Set([...prev, ...categoriesFromBooks])];
        return merged;
      });
    }
  }, [items]);

  const handleBorrow = (bookId) => {
    dispatch(borrowBook(bookId));
  };

  const handleCategoryChange = (e) => {
    const category = e.target.value;
    setSelectedCategory(category);

    if (category === "") {
      dispatch(fetchBooks());
    } else {
      dispatch(fetchBooksByCategory(category));
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const resetForm = () => {
    setForm({
      title: "",
      author: "",
      category: "",
      available: true,
    });
    setEditingId(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingId) {
      dispatch(updateBook({ id: editingId, bookData: form }));
    } else {
      dispatch(addBook(form));
    }

    resetForm();
  };

  const handleEdit = (book) => {
    setEditingId(book.id);
    setForm({
      title: book.title,
      author: book.author,
      category: book.category,
      available: book.available,
    });
  };

  const handleDelete = (id) => {
    dispatch(deleteBook(id));
  };

  const filteredBooks = useMemo(() => {
    return items.filter((book) =>
      book.title.toLowerCase().includes(search.toLowerCase())
    );
  }, [items, search]);

  if (loading) return <div className="container mt-4">Loading books...</div>;
  if (error) return <div className="container mt-4 text-danger">Error: {error}</div>;

  return (
    <div className="container mt-4">
      <h2>{role === "ADMIN" ? "Manage Books" : "Books"}</h2>

      {actionError && <div className="alert alert-danger">{actionError}</div>}

      {role === "MEMBER" && (
        <div className="mb-4">
          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label">
                <strong>Search by Title</strong>
              </label>
              <input
                type="text"
                className="form-control"
                placeholder="Search by title..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">
                <strong>Filter by Category</strong>
              </label>
              <select
                className="form-select"
                value={selectedCategory}
                onChange={handleCategoryChange}
              >
                <option value="">All Categories</option>
                {allCategories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      )}

      {role === "ADMIN" && (
        <div className="card p-3 mb-4">
          <h4>{editingId ? "Update Book" : "Add Book"}</h4>

          <form onSubmit={handleSubmit}>
            <div className="row">
              <div className="col-md-3 mb-2">
                <input
                  className="form-control"
                  name="title"
                  placeholder="Title"
                  value={form.title}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-3 mb-2">
                <input
                  className="form-control"
                  name="author"
                  placeholder="Author"
                  value={form.author}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-3 mb-2">
                <input
                  className="form-control"
                  name="category"
                  placeholder="Category"
                  value={form.category}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-2 mb-2 d-flex align-items-center">
                <input
                  type="checkbox"
                  name="available"
                  checked={form.available}
                  onChange={handleChange}
                  className="form-check-input me-2"
                />
                <label>Available</label>
              </div>

              <div className="col-md-1 mb-2">
                <button className="btn btn-primary w-100">
                  {editingId ? "Save" : "Add"}
                </button>
              </div>
            </div>
          </form>

          {editingId && (
            <button className="btn btn-secondary mt-2" onClick={resetForm}>
              Cancel Edit
            </button>
          )}
        </div>
      )}

      <div className="row">
        {filteredBooks.map((book) => (
          <div className="col-md-4 mb-3" key={book.id}>
            <div className="card p-3 h-100">
              <h5>{book.title}</h5>
              <p>
                <strong>Author:</strong> {book.author}
              </p>
              <p>
                <strong>Category:</strong> {book.category}
              </p>
              <p>
                <strong>Status:</strong>{" "}
                {book.available ? "Available" : "Not Available"}
              </p>

              {role === "MEMBER" && (
                <button
                  className="btn btn-primary mt-2"
                  disabled={!book.available}
                  onClick={() => handleBorrow(book.id)}
                >
                  Borrow
                </button>
              )}

              {role === "ADMIN" && (
                <div className="d-flex gap-2 mt-2">
                  <button
                    className="btn btn-warning btn-sm"
                    onClick={() => handleEdit(book)}
                  >
                    Edit
                  </button>

                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => handleDelete(book.id)}
                  >
                    Delete
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default BooksPage;