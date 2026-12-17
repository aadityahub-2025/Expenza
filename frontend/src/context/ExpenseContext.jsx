import { createContext, useContext, useEffect, useState } from "react";
import { useAuth } from "./AuthContext";
import { getLocalMonthString } from "../utils/date";

const API_URL = (import.meta.env.VITE_API_URL || "http://localhost:5000").replace(/\/+$/, "");

const ExpenseContext = createContext();

export const ExpenseProvider = ({ children }) => {
  const [expenses, setExpenses] = useState([]);
  const [budgets, setBudgets] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const { token, user } = useAuth();

  useEffect(() => {
    let active = true;
    if (!token) {
      setExpenses([]);
      setBudgets({});
      setIsLoading(false);
      return () => {
        active = false;
      };
    }

    const fetchData = async () => {
      setIsLoading(true);
      try {
        const [expenseRes, budgetRes] = await Promise.all([
          fetch(`${API_URL}/api/expenses`, {
            headers: { Authorization: `Bearer ${token}` },
          }),
          fetch(`${API_URL}/api/budgets`, {
            headers: { Authorization: `Bearer ${token}` },
          }),
        ]);

        if (!active) return;
        if (expenseRes.ok) setExpenses(await expenseRes.json());
        if (budgetRes.ok) setBudgets(await budgetRes.json());
      } catch (err) {
        if (active) console.error(err);
      } finally {
        if (active) setIsLoading(false);
      }
    };

    fetchData();
    return () => {
      active = false;
    };
  }, [token]);

  const addExpense = async (expense) => {
    try {
      const res = await fetch(`${API_URL}/api/expenses`, {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}` 
        },
        body: JSON.stringify({
          title: expense.title,
          category: expense.category,
          amount: Number(expense.amount),
          date: expense.date
        })
      });
      if (res.ok) {
        const newExpense = await res.json();
        setExpenses((prev) => [newExpense, ...prev]);
        return true;
      }
      const data = await res.json().catch(() => ({}));
      throw new Error(data.message || data.error || "Failed to add expense");
    } catch (err) {
      console.error(err);
      throw err;
    }
  };

  const deleteExpense = async (id) => {
    try {
      const res = await fetch(`${API_URL}/api/expenses/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        setExpenses((prev) => prev.filter((item) => item.id !== id));
        return true;
      }
      throw new Error("Failed to delete expense");
    } catch (err) {
      console.error(err);
      throw err;
    }
  };

  const updateExpense = async (id, expense) => {
    try {
      const res = await fetch(`${API_URL}/api/expenses/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title: expense.title,
          category: expense.category,
          amount: Number(expense.amount),
          date: expense.date,
        }),
      });
      if (res.ok) {
        const updatedExpense = await res.json();
        setExpenses((prev) =>
          prev.map((item) => (item.id === id ? updatedExpense : item))
        );
        return true;
      }
      const data = await res.json().catch(() => ({}));
      throw new Error(data.message || data.error || "Failed to update expense");
    } catch (err) {
      console.error(err);
      throw err;
    }
  };

  const updateBudget = async (category, amount) => {
    try {
      const res = await fetch(`${API_URL}/api/budgets`, {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}` 
        },
        body: JSON.stringify({ category, amount: Number(amount) })
      });
      if (res.ok) {
        setBudgets(prev => ({ ...prev, [category]: Number(amount) }));
        return true;
      }
      throw new Error("Failed to save budget");
    } catch (err) {
      console.error(err);
      throw err;
    }
  };


  const totalExpense = expenses.reduce((sum, item) => sum + item.amount, 0);
  const monthlyExpense = expenses
    .filter((item) => item.date.startsWith(getLocalMonthString()))
    .reduce((sum, item) => sum + Number(item.amount), 0);
  const totalIncome = user?.monthly_income || 0; 
  const savings = totalIncome - monthlyExpense;

  return (
    <ExpenseContext.Provider
      value={{
        expenses,
        budgets,
        isLoading,
        addExpense,
        updateExpense,
        deleteExpense,
        updateBudget,
        totalIncome,
        totalExpense,
        monthlyExpense,
        savings,
      }}
    >
      {children}
    </ExpenseContext.Provider>
  );
};

export const useExpense = () => useContext(ExpenseContext);