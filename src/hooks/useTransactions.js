import { useState, useEffect, useCallback } from 'react';

const API_BASE = '/api';

export function useTransactions() {
  const [transactions, setTransactions] = useState({ income: [], expenses: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchTransactions = useCallback(async () => {
    try {
      setLoading(true);
      const [incomeRes, expensesRes] = await Promise.all([
        fetch(`${API_BASE}/transactions?type=income`),
        fetch(`${API_BASE}/transactions?type=expense`),
      ]);

      const incomeData = await incomeRes.json();
      const expensesData = await expensesRes.json();

      const income = incomeData.map(t => ({
        id: t.id,
        name: t.category,
        amount: parseFloat(t.amount),
        date: t.date,
        description: t.description,
      }));

      const expenses = expensesData.map(t => ({
        id: t.id,
        name: t.description || t.category,
        amount: parseFloat(t.amount),
        category: t.category,
        date: t.date,
      }));

      setTransactions({ income, expenses });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTransactions();
  }, [fetchTransactions]);

  const addIncome = async (income) => {
    try {
      const res = await fetch(`${API_BASE}/transactions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'income',
          category: income.name,
          amount: income.amount,
          description: income.name,
          date: income.date,
        }),
      });
      const newItem = await res.json();
      setTransactions(prev => ({
        ...prev,
        income: [...prev.income, { ...newItem, name: newItem.category, amount: parseFloat(newItem.amount) }],
      }));
      return newItem;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const addExpense = async (expense) => {
    try {
      const res = await fetch(`${API_BASE}/transactions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'expense',
          category: expense.category,
          amount: expense.amount,
          description: expense.name,
          date: expense.date,
        }),
      });
      const newItem = await res.json();
      setTransactions(prev => ({
        ...prev,
        expenses: [...prev.expenses, { ...newItem, name: newItem.description, amount: parseFloat(newItem.amount) }],
      }));
      return newItem;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const removeIncome = async (id) => {
    try {
      await fetch(`${API_BASE}/transactions/${id}`, { method: 'DELETE' });
      setTransactions(prev => ({
        ...prev,
        income: prev.income.filter(item => item.id !== id),
      }));
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const removeExpense = async (id) => {
    try {
      await fetch(`${API_BASE}/transactions/${id}`, { method: 'DELETE' });
      setTransactions(prev => ({
        ...prev,
        expenses: prev.expenses.filter(item => item.id !== id),
      }));
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  return {
    transactions,
    loading,
    error,
    addIncome,
    addExpense,
    removeIncome,
    removeExpense,
    refresh: fetchTransactions,
  };
}
