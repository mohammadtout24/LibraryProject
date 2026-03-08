import { createSlice } from "@reduxjs/toolkit";

const savedAuth = localStorage.getItem("auth");

const initialState = savedAuth
  ? JSON.parse(savedAuth)
  : {
      isLoggedIn: false,
      email: "",
      password: "",
      role: "",
      userId: null,
    };

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    loginSuccess: (state, action) => {
      state.isLoggedIn = true;
      state.email = action.payload.email;
      state.password = action.payload.password;
      state.role = action.payload.role;
      state.userId = action.payload.userId;

      localStorage.setItem("auth", JSON.stringify(state));
    },
    logout: (state) => {
      state.isLoggedIn = false;
      state.email = "";
      state.password = "";
      state.role = "";
      state.userId = null;

      localStorage.removeItem("auth");
    },
  },
});

export const { loginSuccess, logout } = authSlice.actions;
export default authSlice.reducer;