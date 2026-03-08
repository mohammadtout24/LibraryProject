import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../../api/axiosConfig";
import { fetchBooks } from "../books/booksSlice";

export const fetchLoans = createAsyncThunk(
  "loans/fetchLoans",
  async (_, { getState, rejectWithValue }) => {
    try {
      const { email, password, userId, role } = getState().auth;

      const url =
        role === "ADMIN" ? "/api/loans" : `/api/loans/user/${userId}`;

      const response = await api.get(url, {
        auth: {
          username: email,
          password: password,
        },
      });

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch loans"
      );
    }
  }
);

export const returnLoan = createAsyncThunk(
  "loans/returnLoan",
  async (loanId, { dispatch, getState, rejectWithValue }) => {
    try {
      const { email, password } = getState().auth;

      await api.put(`/api/loans/return/${loanId}`, null, {
        auth: {
          username: email,
          password: password,
        },
      });

      dispatch(fetchLoans());
      dispatch(fetchBooks());
      return loanId;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to return loan"
      );
    }
  }
);

const loansSlice = createSlice({
  name: "loans",
  initialState: {
    items: [],
    loading: false,
    error: null,
    actionError: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchLoans.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchLoans.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchLoans.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(returnLoan.pending, (state) => {
        state.actionError = null;
      })
      .addCase(returnLoan.fulfilled, (state) => {
        state.actionError = null;
      })
      .addCase(returnLoan.rejected, (state, action) => {
        state.actionError = action.payload;
      });
  },
});

export default loansSlice.reducer;