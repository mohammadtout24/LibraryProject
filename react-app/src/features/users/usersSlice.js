import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../../api/axiosConfig";

export const fetchUsers = createAsyncThunk(
  "users/fetchUsers",
  async (_, { getState, rejectWithValue }) => {
    try {
      const { email, password } = getState().auth;

      const response = await api.get("/api/users", {
        auth: { username: email, password },
      });

      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Failed to fetch users");
    }
  }
);

export const addUser = createAsyncThunk(
  "users/addUser",
  async (userData, { dispatch, getState, rejectWithValue }) => {
    try {
      const { email, password } = getState().auth;

      await api.post("/api/users", userData, {
        auth: { username: email, password },
      });

      dispatch(fetchUsers());
      return true;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Failed to add user");
    }
  }
);

export const updateUser = createAsyncThunk(
  "users/updateUser",
  async ({ id, userData }, { dispatch, getState, rejectWithValue }) => {
    try {
      const { email, password } = getState().auth;

      await api.put(`/api/users/${id}`, userData, {
        auth: { username: email, password },
      });

      dispatch(fetchUsers());
      return true;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Failed to update user");
    }
  }
);

export const deleteUser = createAsyncThunk(
  "users/deleteUser",
  async (id, { dispatch, getState, rejectWithValue }) => {
    try {
      const { email, password } = getState().auth;

      await api.delete(`/api/users/${id}`, {
        auth: { username: email, password },
      });

      dispatch(fetchUsers());
      return id;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Failed to delete user");
    }
  }
);

const usersSlice = createSlice({
  name: "users",
  initialState: {
    items: [],
    loading: false,
    error: null,
    actionError: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(addUser.rejected, (state, action) => {
        state.actionError = action.payload;
      })
      .addCase(updateUser.rejected, (state, action) => {
        state.actionError = action.payload;
      })
      .addCase(deleteUser.rejected, (state, action) => {
        state.actionError = action.payload;
      });
  },
});

export default usersSlice.reducer;