
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./../App.css";

const Signup = () => {

    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const handleSignup = (e) => {
        e.preventDefault();

        setError("");

        if (name.trim() === "") {
            setError("Please enter your full name");
            return;
        }

        if (password.length < 8) {
            setError("Password must be at least 8 characters");
            return;
        }

        if (password !== confirmPassword) {
            setError("Passwords do not match");
            return;
        }

        const userEmail = email.trim().toLowerCase();

        // Get all registered users
        let savedUsers = JSON.parse(localStorage.getItem("users")) || [];

        // Preserve previously registered user
        const oldUser = JSON.parse(localStorage.getItem("user"));

        if (oldUser && savedUsers.length === 0) {
            savedUsers.push(oldUser);
        }

        // Check if email already exists
        const existingUser = savedUsers.find(
            (user) => user.email.toLowerCase() === userEmail
        );

        if (existingUser) {
            setError("Email is already registered");
            return;
        }

        // Create new user
        const user = {
            name: name.trim(),
            email: userEmail,
            password
        };

        savedUsers.push(user);

        // Save all registered users
        localStorage.setItem("users", JSON.stringify(savedUsers));

        alert("Account created successfully!");

        navigate("/login");
    };

    return (
        <div className="signup-container">

            <div className="signup-card">

                <h2 className="text-center">Create Account</h2>

                <p className="text-center text-muted mb-4">
                    Sign up to manage your expense
                </p>

                <form onSubmit={handleSignup}>

                    {/* Error message */}
                    {error && (
                        <div className="alert alert-danger">
                            {error}
                        </div>
                    )}

                    {/* Full Name */}
                    <div className="mb-3">
                        <label className="form-label">Full Name</label>

                        <input
                            type="text"
                            className="form-control"
                            placeholder="Enter your full name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />
                    </div>

                    {/* Email */}
                    <div className="mb-3">
                        <label className="form-label">Email Address</label>

                        <input
                            type="email"
                            className="form-control"
                            placeholder="Enter your email address"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    {/* Password */}
                    <div className="mb-3">
                        <label className="form-label">Password</label>

                        <div className="input-group">

                            <input
                                type={showPassword ? "text" : "password"}
                                className="form-control"
                                placeholder="Enter your password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />

                            <button
                                type="button"
                                className="btn btn-outline-secondary"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                <i className={showPassword ? "bi bi-eye" : "bi bi-eye-slash"}></i>
                            </button>

                        </div>
                    </div>

                    {/* Confirm Password */}
                    <div className="mb-3">
                        <label className="form-label">Confirm Password</label>

                        <div className="input-group">

                            <input
                                type={showConfirmPassword ? "text" : "password"}
                                className="form-control"
                                placeholder="Confirm your password"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                required
                            />

                            <button
                                type="button"
                                className="btn btn-outline-secondary"
                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                            >
                                <i className={showConfirmPassword ? "bi bi-eye" : "bi bi-eye-slash"}></i>
                            </button>

                        </div>
                    </div>

                    {/* Signup button */}
                    <button
                        type="submit"
                        className="btn w-100"
                        style={{ background: "#A29BFE" }}
                    >
                        Create Account
                    </button>

                </form>

                <p className="text-center mt-3 mb-0">
                    Already have an account? <Link to="/login">Login</Link>
                </p>

            </div>

        </div>
    );
};

export default Signup;
