
import { useNavigate } from "react-router-dom";
import { useExpense } from "../context/ExpenseContext";
import { useState } from "react";

const Transactions = () => {

    const navigate = useNavigate();

    const { transactions, setTransactions } = useExpense();

    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("all");

    // Search and filter transactions
    const filteredTransactions = transactions.filter((transaction) => {

        const matchesSearch = transaction.title
            .toLowerCase()
            .includes(search.toLowerCase());

        const matchesFilter =
            filter === "all" || transaction.type === filter;

        return matchesSearch && matchesFilter;
    });

    // Delete transaction
    const handleDelete = (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this transaction?"
        );

        if (confirmDelete) {

            setTransactions((prevTransactions) =>
                prevTransactions.filter(
                    (transaction) => transaction.id !== id
                )
            );

        }
    };

    return (
        <div className="container-fluid p-4 dashboard-content">

            <div className="d-flex justify-content-between align-items-center mb-4">

                <div>
                    <h2>Transactions</h2>

                    <p className="text-muted fst-italic">
                        Manage your income and expenses
                    </p>
                </div>

                <button
                    className="btn text-light"
                    style={{ background: "#A29BFE" }}
                    onClick={() => navigate("/add-transaction")}
                >
                    + Add Transaction
                </button>

            </div>

            {/* Search and Filter */}
            <div className="card p-3 shadow-sm mb-4">

                <div className="row g-3">

                    <div className="col-md-6">

                        <input
                            type="text"
                            className="form-control"
                            placeholder="Search transactions..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />

                    </div>

                    <div className="col-md-6">

                        <select
                            className="form-select"
                            value={filter}
                            onChange={(e) => setFilter(e.target.value)}
                        >
                            <option value="all">All Transactions</option>
                            <option value="income">Income</option>
                            <option value="expense">Expenses</option>
                        </select>

                    </div>

                </div>

            </div>

            {/* Transactions Table */}
            <div className="card p-3 shadow-sm">

                <h5 className="mb-3">All Transactions</h5>

                <div className="table-responsive">

                    <table className="table align-middle">

                        <thead>
                            <tr>
                                <th>Title</th>
                                <th>Category</th>
                                <th>Date</th>
                                <th>Type</th>
                                <th>Amount</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>

                            {filteredTransactions.length > 0 ? (

                                filteredTransactions.map((transaction) => (

                                    <tr key={transaction.id}>

                                        <td>{transaction.title}</td>

                                        <td>{transaction.category}</td>

                                        <td>{transaction.date}</td>

                                        <td>
                                            <span
                                                className={
                                                    transaction.type === "income"
                                                        ? "text-success"
                                                        : "text-danger"
                                                }
                                            >
                                                {transaction.type}
                                            </span>
                                        </td>

                                        <td
                                            className={
                                                transaction.type === "income"
                                                    ? "text-success"
                                                    : "text-danger"
                                            }
                                        >
                                            {transaction.type === "income" ? "+" : "-"} ₹{transaction.amount}
                                        </td>

                                        <td>

                                            <button
                                                className="btn btn-sm btn-outline-primary me-2"
                                                onClick={() =>
                                                    navigate(`/edit-transaction/${transaction.id}`)
                                                }
                                            >
                                                Edit
                                            </button>

                                            <button
                                                className="btn btn-sm btn-outline-danger"
                                                onClick={() =>
                                                    handleDelete(transaction.id)
                                                }
                                            >
                                                Delete
                                            </button>

                                        </td>

                                    </tr>

                                ))

                            ) : (

                                <tr>
                                    <td
                                        colSpan="6"
                                        className="text-center text-muted py-4"
                                    >
                                        No transactions found
                                    </td>
                                </tr>

                            )}

                        </tbody>

                    </table>

                </div>

            </div>

        </div>
    );
};

export default Transactions;
