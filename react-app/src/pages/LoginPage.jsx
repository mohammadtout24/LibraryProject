import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import api from "../api/axiosConfig";
import { loginSuccess } from "../features/auth/authSlice";

function LoginPage() {

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {

      const response = await api.get(
        `/api/users/me/by-email?email=${form.email}`,
        {
          auth: {
            username: form.email,
            password: form.password
          }
        }
      );

      const loggedUser = response.data;

      dispatch(
        loginSuccess({
          email: form.email,
          password: form.password,
          role: loggedUser.role,
          userId: loggedUser.id
        })
      );

      navigate("/books");

    } catch (err) {
      setError("Invalid email or password");
    }
  };

  return (
    <div className="container mt-5" style={{maxWidth:"400px"}}>

      <div className="card p-4">

        <h3 className="mb-3 text-center">Login</h3>

        {error && (
          <div className="alert alert-danger">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin}>

          <div className="mb-3">
            <label>Email</label>

            <input
              type="email"
              name="email"
              className="form-control"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label>Password</label>

            <input
              type="password"
              name="password"
              className="form-control"
              value={form.password}
              onChange={handleChange}
              required
            />
          </div>

          <button className="btn btn-primary w-100">
            Login
          </button>

        </form>

      </div>

    </div>
  );
}

export default LoginPage;