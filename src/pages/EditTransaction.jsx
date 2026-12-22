
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useExpense } from "../context/ExpenseContext";

function EditTransaction() {

    const navigate = useNavigate();
    const { id } = useParams();

    const { transactions, setTransactions } = useExpense();

    // Find the selected transaction
    const transaction = transactions.find(
        (item) => item.id === Number(id)
    );

    // Store existing transaction details
    const [title, setTitle] = useState(transaction?.title || "");
    const [amount, setAmount] = useState(transaction?.amount || "");
    const [type, setType] = useState(transaction?.type || "");
    const [category, setCategory] = useState(transaction?.category || "");
    const [date, setDate] = useState(transaction?.date || "");

    // Update transaction details
    const handleUpdate = (e) => {
        e.preventDefault();

        if (title.trim() === "" || Number(amount) <= 0) {
            alert("Please enter a valid title and amount");
            return;
        }

        setTransactions((prevTransactions) =>
            prevTransactions.map((item) => {

                if (item.id === Number(id)) {
                    return {
                        ...item,
                        title: title.trim(),
                        amount: Number(amount),
                        type,
                        category,
                        date
                    };
                }

                return item;
            })
        );

        alert("Transaction updated successfully!");

        navigate("/transactions");
    };

    // Show message if transaction is not found
    if (!transaction) {
        return (
            <div className="container p-4">

                <h4>Transaction not found</h4>

                <button
                    className="btn btn-primary"
                    onClick={() => navigate("/transactions")}
                >
                    Back to Transactions
                </button>

            </div>
        );
    }

    return (
        <div className="container-fluid p-4 dashboard-content">

            <h2 className="mb-2">Edit Transaction</h2>

            <p className="text-muted mb-4">
                Update your transaction details
            </p>

            <div className="card p-4 shadow-sm">

                <form onSubmit={handleUpdate}>

                    {/* Transaction Title */}
                    <div className="mb-3">
                        <label className="form-label">Title</label>

                        <input
                            type="text"
                            className="form-control"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            required
                        />
                    </div>

                    {/* Transaction Amount */}
                    <div className="mb-3">
                        <label className="form-label">Amount (₹)</label>

                        <input
                            type="number"
                            className="form-control"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            required
                            min="0.01"
                            step="0.01"
                        />
                    </div>

                    {/* Transaction Type */}
                    <div className="mb-3">
                        <label className="form-label">Transaction Type</label>

                        <select
                            className="form-select"
                            value={type}
                            onChange={(e) => setType(e.target.value)}
                            required
                        >
                            <option value="income">Income</option>
                            <option value="expense">Expense</option>
                        </select>
                    </div>

                    {/* Transaction Category */}
                    <div className="mb-3">
                        <label className="form-label">Category</label>

                        <select
                            className="form-select"
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            required
                        >
                            <option value="food">Food</option>
                            <option value="shopping">Shopping</option>
                            <option value="travel">Travel</option>
                            <option value="bills">Bills</option>
                            <option value="salary">Salary</option>
                            <option value="other">Other</option>
                        </select>
                    </div>

                    {/* Transaction Date */}
                    <div className="mb-4">
                        <label className="form-label">Date</label>

                        <input
                            type="date"
                            className="form-control"
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            required
                        />
                    </div>

                    {/* Form Buttons */}
                    <div className="d-flex gap-2">

                        <button type="submit" className="btn btn-primary">
                            Update Transaction
                        </button>

                        <button
                            type="button"
                            className="btn btn-outline-secondary"
                            onClick={() => navigate("/transactions")}
                        >
                            Cancel
                        </button>

                    </div>

                </form>

            </div>
        </div>
    );
}

export default EditTransaction;
