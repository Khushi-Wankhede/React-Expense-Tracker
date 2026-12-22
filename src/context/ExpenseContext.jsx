
import { createContext, useState, useEffect, useContext } from "react";

const ExpenseContext = createContext();

export function ExpenseProvider({ children }) {

    const [userData, setUserData] = useState({
        email: null,
        transactions: [],
        loaded: false
    });

    // Load transactions for the logged-in user
    useEffect(() => {

        const handleUserChange = () => {

            const currentUser = JSON.parse(
                localStorage.getItem("currentUser")
            );

            const email = currentUser?.email
                ?.trim()
                .toLowerCase() || null;

            const savedTransactions = email
                ? localStorage.getItem(`transactions_${email}`)
                : null;

            setUserData({
                email,
                transactions: savedTransactions
                    ? JSON.parse(savedTransactions)
                    : [],
                loaded: true
            });

        };

        handleUserChange();

        window.addEventListener("userChanged", handleUserChange);
        window.addEventListener("storage", handleUserChange);

        return () => {
            window.removeEventListener("userChanged", handleUserChange);
            window.removeEventListener("storage", handleUserChange);
        };

    }, []);

    // Save transactions for the current user
    useEffect(() => {

        if (userData.loaded && userData.email) {

            localStorage.setItem(
                `transactions_${userData.email}`,
                JSON.stringify(userData.transactions)
            );

        }

    }, [userData]);

    // Update transactions
    const setTransactions = (updatedTransactions) => {

        setUserData((prevData) => ({

            ...prevData,

            transactions:
                typeof updatedTransactions === "function"
                    ? updatedTransactions(prevData.transactions)
                    : updatedTransactions

        }));

    };

    return (
        <ExpenseContext.Provider
            value={{
                transactions: userData.transactions,
                setTransactions
            }}
        >
            {children}
        </ExpenseContext.Provider>
    );
}

export function useExpense() {
    return useContext(ExpenseContext);
}

export default ExpenseContext;
