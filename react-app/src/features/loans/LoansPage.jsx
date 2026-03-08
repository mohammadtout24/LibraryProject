import React, { useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchLoans, returnLoan } from "./loansSlice";

function LoansPage() {
  const dispatch = useDispatch();
  const { items, loading, error, actionError } = useSelector((state) => state.loans);
  const { role } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(fetchLoans());
  }, [dispatch]);

  const activeLoans = useMemo(
    () => items.filter((loan) => loan.status === "BORROWED"),
    [items]
  );

  const handleReturn = (loanId) => {
    dispatch(returnLoan(loanId));
  };

  if (loading) return <div className="container mt-4">Loading loans...</div>;
  if (error) return <div className="container mt-4 text-danger">Error: {error}</div>;

  return (
    <div className="container mt-4">
      <h2>{role === "ADMIN" ? "All Loans" : "My Loans"}</h2>
      <p>Active loans: {activeLoans.length}</p>

      {actionError && <div className="alert alert-danger">{actionError}</div>}

      <table className="table table-bordered">
        <thead>
          <tr>
            <th>ID</th>
            {role === "ADMIN" && <th>User</th>}
            <th>Book</th>
            <th>Status</th>
            <th>Loan Date</th>
            <th>Return Date</th>
            {role === "MEMBER" && <th>Action</th>}
          </tr>
        </thead>
        <tbody>
          {items.map((loan) => (
            <tr key={loan.id}>
              <td>{loan.id}</td>
              {role === "ADMIN" && <td>{loan.user?.name}</td>}
              <td>{loan.book?.title}</td>
              <td>{loan.status}</td>
              <td>{loan.loanDate}</td>
              <td>{loan.returnDate || "-"}</td>
              {role === "MEMBER" && (
                <td>
                  <button
                    className="btn btn-success btn-sm"
                    disabled={loan.status !== "BORROWED"}
                    onClick={() => handleReturn(loan.id)}
                  >
                    Return
                  </button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default LoansPage;