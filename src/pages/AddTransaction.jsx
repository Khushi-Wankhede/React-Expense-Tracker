
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useExpense } from "../context/ExpenseContext";

function AddTransaction() {

    const navigate = useNavigate();

    const { transactions, setTransactions } = useExpense();

    const [title, setTitle] = useState("");
    const [amount, setAmount] = useState("");
    const [type, setType] = useState("");
    const [category, setCategory] = useState("");
    const [date, setDate] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        if (title.trim() === "" || Number(amount) <= 0) {
            alert("Please enter a valid title and amount");
            return;
        }

        const newTransaction = {
            id: Date.now(),
            title: title.trim(),
            amount: Number(amount),
            type,
            category,
            date
        };

        setTransactions((prevTransactions) => [
            ...prevTransactions,
            newTransaction
        ]);

        navigate("/transactions");
    };

    return (
        <div className="container-fluid p-4 dashboard-content">

            <h2 className="mb-2">Add Transaction</h2>

            <p className="text-muted mb-4">
                Enter your income or expense details
            </p>

            <div className="card p-4 shadow-sm">

                <form onSubmit={handleSubmit}>

                    {/* Transaction Title */}
                    <div className="mb-3">
                        <label className="form-label">Title</label>

                        <input
                            type="text"
                            className="form-control"
                            placeholder="Enter transaction title"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            required
                        />
                    </div>

                    {/* Amount */}
                    <div className="mb-3">
                        <label className="form-label">Amount (₹)</label>

                        <input
                            type="number"
                            className="form-control"
                            placeholder="Enter amount"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            min="0.01"
                            step="0.01"
                            required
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
                            <option value="">Select type</option>
                            <option value="income">Income</option>
                            <option value="expense">Expense</option>
                        </select>
                    </div>

                    {/* Category */}
                    <div className="mb-3">
                        <label className="form-label">Category</label>

                        <select
                            className="form-select"
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            required
                        >
                            <option value="">Select category</option>
                            <option value="food">Food</option>
                            <option value="shopping">Shopping</option>
                            <option value="travel">Travel</option>
                            <option value="bills">Bills</option>
                            <option value="salary">Salary</option>
                            <option value="other">Other</option>
                        </select>
                    </div>

                    {/* Date */}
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

                    <div className="d-flex gap-2">

                        <button type="submit" className="btn btn-primary">
                            Save Transaction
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

export default AddTransaction;
