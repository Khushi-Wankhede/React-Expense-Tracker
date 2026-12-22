
import { NavLink, useNavigate } from "react-router-dom";

const Sidebar = () => {

    const navigate = useNavigate();

    const handleLogout = () => {

        localStorage.removeItem("isLoggedIn");
        localStorage.removeItem("currentUser");

        // Notify ExpenseContext about logout
        window.dispatchEvent(new Event("userChanged"));

        navigate("/login", { replace: true });
    };

    return (
        <div className="sidebar p-3">

            <h4 className="mb-4">Expense Tracker</h4>

            <nav className="nav flex-column">

                <NavLink to="/dashboard" className="nav-link">
                    Dashboard
                </NavLink>

                <NavLink to="/transactions" className="nav-link">
                    Transaction
                </NavLink>

                <NavLink to="/profile" className="nav-link">
                    Profile
                </NavLink>

            </nav>

            {/* Logout Button */}
            <button
                className="btn btn-outline-danger w-100 mt-4"
                onClick={handleLogout}
            >
                Logout
            </button>

        </div>
    );
};

export default Sidebar;
