
import { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate, Outlet } from "react-router-dom";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import Transactions from "./pages/Transactions";
import AddTransaction from "./pages/AddTransaction";
import EditTransaction from "./pages/EditTransaction";
import Profile from "./pages/Profile";

import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";

import { ExpenseProvider } from "./context/ExpenseContext";

import "./App.css";


// Main Layout of application
const MainLayout = ({ darkMode, toggleTheme }) => {

    return (
        <div className={darkMode ? "app-layout dark-mode" : "app-layout"}>

            <Sidebar />

            <div className="flex-grow-1 main-content">

                <Navbar darkMode={darkMode} toggleTheme={toggleTheme} />

                <main>
                    <Outlet />
                </main>

            </div>
        </div>
    );
};


// Protected Routes
const ProtectedRoute = () => {

    const isLoggedIn = localStorage.getItem("isLoggedIn");
    const currentUser = localStorage.getItem("currentUser");

    return isLoggedIn && currentUser
        ? <Outlet />
        : <Navigate to="/login" replace />;

};


const App = () => {

    const [darkMode, setDarkMode] = useState(false);

    const toggleTheme = () => {
        setDarkMode(!darkMode);
    };

    return (

        <ExpenseProvider>

            <BrowserRouter>

                <Routes>

                    {/* Authentication Pages */}
                    <Route path="/" element={<Navigate to="/login" />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/signup" element={<Signup />} />

                    {/* Protected Routes */}
                    <Route element={<ProtectedRoute />}>

                        <Route
                            element={
                                <MainLayout
                                    darkMode={darkMode}
                                    toggleTheme={toggleTheme}
                                />
                            }
                        >

                            <Route path="/dashboard" element={<Dashboard />} />
                            <Route path="/transactions" element={<Transactions />} />
                            <Route path="/add-transaction" element={<AddTransaction />} />
                            <Route path="/profile" element={<Profile />} />
                            <Route path="/edit-transaction/:id" element={<EditTransaction />} />

                        </Route>

                    </Route>

                </Routes>

            </BrowserRouter>

        </ExpenseProvider>

    );
};

export default App;
