import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import withAuth from "./components/withAuth";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import BooksPage from "./features/books/BooksPage";
import LoansPage from "./features/loans/LoansPage";
import UsersPage from "./features/users/UsersPage";

const ProtectedBooksPage = withAuth(BooksPage);
const ProtectedLoansPage = withAuth(LoansPage);
const ProtectedUsersPage = withAuth(UsersPage);

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Navigate to="/books" />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/books" element={<ProtectedBooksPage />} />
        <Route path="/loans" element={<ProtectedLoansPage />} />
        <Route path="/users" element={<ProtectedUsersPage />} />
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </>
  );
}

export default App;