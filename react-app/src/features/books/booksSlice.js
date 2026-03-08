import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../../api/axiosConfig";

export const fetchBooks = createAsyncThunk(
  "books/fetchBooks",
  async (_, { getState, rejectWithValue }) => {
    try {
      const { email, password } = getState().auth;

      const response = await api.get("/api/books", {
        auth: { username: email, password },
      });

      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Failed to fetch books");
    }
  }
);

export const fetchBooksByCategory = createAsyncThunk(
  "books/fetchBooksByCategory",
  async (category, { getState, rejectWithValue }) => {
    try {
      const { email, password } = getState().auth;

      const response = await api.get(`/api/books/category/${category}`, {
        auth: { username: email, password },
      });

      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Failed to fetch books by category");
    }
  }
);

export const borrowBook = createAsyncThunk(
  "books/borrowBook",
  async (bookId, { dispatch, getState, rejectWithValue }) => {
    try {
      const { email, password, userId } = getState().auth;

      await api.post(`/api/loans/borrow?bookId=${bookId}&userId=${userId}`, null, {
        auth: { username: email, password },
      });

      dispatch(fetchBooks());
      return bookId;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Failed to borrow book");
    }
  }
);

export const addBook = createAsyncThunk(
  "books/addBook",
  async (bookData, { dispatch, getState, rejectWithValue }) => {
    try {
      const { email, password } = getState().auth;

      await api.post("/api/books", bookData, {
        auth: { username: email, password },
      });

      dispatch(fetchBooks());
      return true;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Failed to add book");
    }
  }
);

export const updateBook = createAsyncThunk(
  "books/updateBook",
  async ({ id, bookData }, { dispatch, getState, rejectWithValue }) => {
    try {
      const { email, password } = getState().auth;

      await api.put(`/api/books/${id}`, bookData, {
        auth: { username: email, password },
      });

      dispatch(fetchBooks());
      return true;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Failed to update book");
    }
  }
);

export const deleteBook = createAsyncThunk(
  "books/deleteBook",
  async (id, { dispatch, getState, rejectWithValue }) => {
    try {
      const { email, password } = getState().auth;

      await api.delete(`/api/books/${id}`, {
        auth: { username: email, password },
      });

      dispatch(fetchBooks());
      return id;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Failed to delete book");
    }
  }
);

const booksSlice = createSlice({
  name: "books",
  initialState: {
    items: [],
    loading: false,
    error: null,
    actionError: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchBooks.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchBooks.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchBooks.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(fetchBooksByCategory.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchBooksByCategory.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchBooksByCategory.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(borrowBook.rejected, (state, action) => {
        state.actionError = action.payload;
      })
      .addCase(addBook.rejected, (state, action) => {
        state.actionError = action.payload;
      })
      .addCase(updateBook.rejected, (state, action) => {
        state.actionError = action.payload;
      })
      .addCase(deleteBook.rejected, (state, action) => {
        state.actionError = action.payload;
      });
  },
});

export default booksSlice.reducer;