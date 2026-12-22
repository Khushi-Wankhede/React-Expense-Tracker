
import { useNavigate } from "react-router-dom";
import { useExpense } from "../context/ExpenseContext";
import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    Legend,
    ResponsiveContainer
} from "recharts";

function Dashboard() {

    const navigate = useNavigate();

    // Get current user's transactions
    const { transactions } = useExpense();

    // Calculate total income
    const totalIncome = transactions
        .filter((item) => item.type === "income")
        .reduce((total, item) => total + Number(item.amount), 0);

    // Calculate total expenses
    const totalExpenses = transactions
        .filter((item) => item.type === "expense")
        .reduce((total, item) => total + Number(item.amount), 0);

    // Calculate balance and savings
    const totalBalance = totalIncome - totalExpenses;
    const savings = totalBalance;

    // Get latest 5 transactions
    const recentTransactions = [...transactions]
        .sort((a, b) => new Date(b.date) - new Date(a.date))
        .slice(0, 5);

    // Format transaction date
    const formatDate = (date) => {
        return new Date(date + "T00:00:00").toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });
    };

    // Calculate expenses category-wise
    const categoryExpenses = transactions
        .filter((item) => item.type === "expense")
        .reduce((result, item) => {

            const category = item.category || "Other";

            result[category] =
                (result[category] || 0) + Number(item.amount);

            return result;

        }, {});

    // Convert expenses into chart data
    const chartData = Object.keys(categoryExpenses).map((category) => ({
        name: category,
        value: categoryExpenses[category]
    }));

    // Chart colors
    const COLORS = [
        "#8884d8",
        "#82ca9d",
        "#ffc658",
        "#ff8042",
        "#0088FE",
        "#00C49F"
    ];

    return (
        <div className="container-fluid p-4 dashboard-content">

            <h2 className="mb-4">Dashboard</h2>

            <div className="row g-4">

                {/* Total Balance */}
                <div className="col-md-6 col-lg-3">
                    <div className="card p-3 shadow-sm">

                        <div className="d-flex justify-content-between align-items-center">
                            <h6 className="text-muted">Total Balance</h6>
                            <span className="fs-3">💰</span>
                        </div>

                        <h3 className="fw-bold">
                            ₹{totalBalance.toLocaleString("en-IN")}
                        </h3>

                        <small className="text-muted">Available balance</small>

                    </div>
                </div>

                {/* Total Income */}
                <div className="col-md-6 col-lg-3">
                    <div className="card p-3 shadow-sm">

                        <div className="d-flex justify-content-between align-items-center">
                            <h6 className="text-muted">Total Income</h6>
                            <span className="fs-3">📈</span>
                        </div>

                        <h3 className="fw-bold text-success">
                            ₹{totalIncome.toLocaleString("en-IN")}
                        </h3>

                        <small className="text-muted">Money received</small>

                    </div>
                </div>

                {/* Total Expenses */}
                <div className="col-md-6 col-lg-3">
                    <div className="card p-3 shadow-sm">

                        <div className="d-flex justify-content-between align-items-center">
                            <h6 className="text-muted">Total Expenses</h6>
                            <span className="fs-3">📉</span>
                        </div>

                        <h3 className="fw-bold text-danger">
                            ₹{totalExpenses.toLocaleString("en-IN")}
                        </h3>

                        <small className="text-muted">Money spent</small>

                    </div>
                </div>

                {/* Savings */}
                <div className="col-md-6 col-lg-3">
                    <div className="card p-3 shadow-sm">

                        <div className="d-flex justify-content-between align-items-center">
                            <h6 className="text-muted">Savings</h6>
                            <span className="fs-3">🐷</span>
                        </div>

                        <h3 className="fw-bold text-primary">
                            ₹{savings.toLocaleString("en-IN")}
                        </h3>

                        <small className="text-muted">Income - Expenses</small>

                    </div>
                </div>

            </div>

            {/* Category-wise Expense Summary */}
            <div className="row mt-4">

                <div className="col-lg-6">

                    <div className="card shadow-sm p-3 mt-2">

                        <h5 className="mb-3">Category-wise Expenses</h5>

                        {chartData.length > 0 ? (

                            <ResponsiveContainer width="100%" height={250}>

                                <PieChart>

                                    <Pie
                                        data={chartData}
                                        dataKey="value"
                                        nameKey="name"
                                        cx="50%"
                                        cy="50%"
                                        outerRadius={80}
                                        label={({ name, value }) =>
                                            `${name}: ₹${value}`
                                        }
                                    >

                                        {chartData.map((entry, index) => (

                                            <Cell
                                                key={index}
                                                fill={COLORS[index % COLORS.length]}
                                            />

                                        ))}

                                    </Pie>

                                    <Tooltip />
                                    <Legend />

                                </PieChart>

                            </ResponsiveContainer>

                        ) : (

                            <p className="text-center text-muted py-5">
                                No expense data available. Add a transaction to see your chart.
                            </p>

                        )}

                    </div>

                </div>

                {/* Recent Transactions */}
                <div className="col-lg-6">

                    <div className="card shadow-sm p-3 mt-2">

                        <div className="d-flex justify-content-between align-items-center mb-3">

                            <h5 className="mb-0">Recent Transactions</h5>

                            <button
                                className="btn btn-outline-primary btn-sm"
                                onClick={() => navigate("/transactions")}
                            >
                                View All
                            </button>

                        </div>

                        <div className="table-responsive">

                            <table className="table align-middle">

                                <thead>
                                    <tr>
                                        <th>Transaction</th>
                                        <th>Category</th>
                                        <th>Date</th>
                                        <th>Amount</th>
                                    </tr>
                                </thead>

                                <tbody>

                                    {recentTransactions.length > 0 ? (

                                        recentTransactions.map((transaction) => (

                                            <tr key={transaction.id}>

                                                <td>{transaction.title}</td>

                                                <td>{transaction.category}</td>

                                                <td>{formatDate(transaction.date)}</td>

                                                <td className={
                                                    transaction.type === "income"
                                                        ? "text-success"
                                                        : "text-danger"
                                                }>
                                                    {transaction.type === "income" ? "+" : "-"} ₹
                                                    {Number(transaction.amount).toLocaleString("en-IN")}
                                                </td>

                                            </tr>

                                        ))

                                    ) : (

                                        <tr>
                                            <td
                                                colSpan="4"
                                                className="text-center text-muted py-4"
                                            >
                                                No transactions added yet
                                            </td>
                                        </tr>

                                    )}

                                </tbody>

                            </table>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default Dashboard;
