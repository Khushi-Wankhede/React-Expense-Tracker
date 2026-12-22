
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./../App.css";

const Login = () => {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const handleLogin = (e) => {
        e.preventDefault();

        // Get all registered users
        let savedUsers = JSON.parse(localStorage.getItem("users")) || [];

        // Preserve previously registered user
        const oldUser = JSON.parse(localStorage.getItem("user"));

        if (oldUser && savedUsers.length === 0) {
            savedUsers.push(oldUser);
            localStorage.setItem("users", JSON.stringify(savedUsers));
        }

        const userEmail = email.trim().toLowerCase();

        // Find user with matching email and password
        const loggedInUser = savedUsers.find(
            (user) =>
                user.email.toLowerCase() === userEmail &&
                user.password === password
        );

        if (loggedInUser) {

            localStorage.setItem("isLoggedIn", "true");
            localStorage.setItem("currentUser", JSON.stringify(loggedInUser));

            // Notify ExpenseContext about login
            window.dispatchEvent(new Event("userChanged"));

            alert("Login successful!");
            navigate("/dashboard");

        } else {
            alert("Invalid email or password!");
        }
    };

    return (
        <div className="login-container end">

            <div className="login-card">

                <h2 className="text-left mb-2">Welcome Back</h2>

                <p className="text-left text-muted mb-4">
                    Login to your Expense Tracker
                </p>

                <form onSubmit={handleLogin}>

                    {/* Email field */}
                    <div className="mb-3">

                        <label className="form-label">Email Address</label>

                        <input
                            type="email"
                            className="form-control"
                            placeholder="Enter your Email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />

                    </div>

                    {/* Password field */}
                    <div className="mb-3">

                        <label className="form-label">Password</label>

                        <div className="input-group">

                            <input
                                type={showPassword ? "text" : "password"}
                                className="form-control"
                                placeholder="Enter your Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />

                            <button
                                type="button"
                                className="btn btn-outline-secondary"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                <i className={showPassword ? "bi bi-eye-slash" : "bi bi-eye"}></i>
                            </button>

                        </div>

                    </div>

                    {/* Login button */}
                    <button
                        type="submit"
                        className="btn w-100"
                        style={{ background: "#A29BFE" }}
                    >
                        Login
                    </button>

                </form>

                <p className="text-center mt-3 mb-0">
                    Don't have account? <Link to="/signup">Sign up</Link>
                </p>

            </div>

        </div>
    );
};

export default Login;
