
import { useNavigate } from "react-router-dom";

const Navbar = ({ darkMode, toggleTheme }) => {

    const navigate = useNavigate();

    const currentUser = JSON.parse(localStorage.getItem("currentUser"));

    const userName = currentUser ? currentUser.name : "User";

    return (
        <div className="navbar px-4 py-3 d-flex justify-content-end">

            {/* Dark Mode Toggle Button */}
            {/*<button
                className="btn btn-outline-secondary me-4"
                onClick={toggleTheme}
            >
                {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
            </button>*/}
              

                {/* User Profile Name */}
                <div className="d-flex align-items-center gap-2">

                    <div
                        className="rounded-circle text-white p-2 d-flex justify-content-center align-items-center"
                        style={{ width: "37px", height: "37px", background: "#A29BFE" }}
                    >
                        {userName.charAt(0).toUpperCase()}
                    </div>

                    <span>{userName}</span>

                </div>

        </div>
    );
};

export default Navbar;
