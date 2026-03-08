import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../features/auth/authSlice";

function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isLoggedIn, role, email } = useSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-3">
      <Link className="navbar-brand" to="/">Library</Link>

      <div className="navbar-nav me-auto">
        {isLoggedIn && <Link className="nav-link" to="/books">Books</Link>}
        {isLoggedIn && <Link className="nav-link" to="/loans">Loans</Link>}

        {isLoggedIn && role === "ADMIN" && (
          <a className="nav-link" href="http://localhost:8080/admin/users">
            Users
          </a>
        )}
      </div>

      <div className="d-flex align-items-center text-white">
        {isLoggedIn ? (
          <>
            <span className="me-3">
              {email} ({role})
            </span>
            <button className="btn btn-outline-light btn-sm" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <Link className="btn btn-outline-light btn-sm" to="/login">
            Login
          </Link>
        )}
      </div>
    </nav>
  );
}

export default Navbar;