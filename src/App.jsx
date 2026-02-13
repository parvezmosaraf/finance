import { useState, useEffect } from 'react';
import Header from './components/Header';
import SummaryCards from './components/SummaryCards';
import BudgetForm from './components/BudgetForm';
import Charts from './components/Charts';
import HistoryPanel from './components/HistoryPanel';
import FinancialStatement from './components/FinancialStatement';
import ExportButtons from './components/ExportButtons';
import { useLocalStorage } from './hooks/useLocalStorage';
import { useTransactions } from './hooks/useTransactions';
import {
  calculateTotalIncome,
  calculateTotalExpenses,
  calculateNetSavings,
  calculateSavingsRate,
} from './utils/calculations';

export default function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('dark-mode');
    return saved !== null ? JSON.parse(saved) : true;
  });
  const [activeTab, setActiveTab] = useState('dashboard');
  const [history, setHistory] = useLocalStorage('budget-history', []);
  const [borrowed, setBorrowed] = useLocalStorage('borrowed-money', []);
  const [owed, setOwed] = useLocalStorage('owed-money', []);
  const [bankAccounts, setBankAccounts] = useLocalStorage('bank-accounts', []);
  const [savings, setSavings] = useLocalStorage('savings', []);

  const { transactions, addIncome, addExpense, removeIncome, removeExpense } = useTransactions();

  const income = transactions.income;
  const expenses = transactions.expenses;

  useEffect(() => {
    localStorage.setItem('dark-mode', JSON.stringify(darkMode));
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  const totalIncome = calculateTotalIncome(income);
  const totalExpenses = calculateTotalExpenses(expenses);
  const netSavings = calculateNetSavings(totalIncome, totalExpenses);
  const savingsRate = calculateSavingsRate(totalIncome, totalExpenses);

  const summary = {
    totalIncome,
    totalExpenses,
    netSavings,
    savingsRate,
  };

  const handleAddIncome = async (incomeData) => {
    await addIncome({
      name: incomeData.name,
      amount: incomeData.amount,
      date: incomeData.date,
    });
  };

  const handleAddExpense = async (expenseData) => {
    await addExpense({
      name: expenseData.name,
      amount: expenseData.amount,
      category: expenseData.category,
      date: expenseData.date,
    });
  };

  const handleRemoveIncome = async (id) => {
    await removeIncome(id);
  };

  const handleRemoveExpense = async (id) => {
    await removeExpense(id);
  };

  const handleSave = (name, incomeData, expensesData) => {
    const newEntry = {
      id: Date.now(),
      name,
      date: new Date().toISOString(),
      income: incomeData,
      expenses: expensesData,
    };
    setHistory([newEntry, ...history]);
  };

  const handleLoad = (item) => {
    setActiveTab('dashboard');
  };

  const handleDelete = (id) => {
    setHistory(history.filter(item => item.id !== id));
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-gradient-to-br dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 transition-colors duration-300">
      <Header activeTab={activeTab} setActiveTab={setActiveTab} darkMode={darkMode} setDarkMode={setDarkMode} />
      
      <main className="max-w-7xl mx-auto px-2 sm:px-4 md:px-6 py-4 md:py-8">
        {activeTab === 'dashboard' ? (
          <div className="space-y-4 md:space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">Dashboard</h2>
              <ExportButtons 
                income={income} 
                expenses={expenses} 
                summary={summary} 
                darkMode={darkMode}
                borrowed={borrowed}
                owed={owed}
                bankAccounts={bankAccounts}
                savings={savings}
              />
            </div>
            
            <SummaryCards summary={summary} />
            
            <BudgetForm
              income={income}
              setIncome={() => {}}
              expenses={expenses}
              setExpenses={() => {}}
              onAddIncome={handleAddIncome}
              onAddExpense={handleAddExpense}
              onRemoveIncome={handleRemoveIncome}
              onRemoveExpense={handleRemoveExpense}
            />
            
            <Charts expenses={expenses} summary={summary} darkMode={darkMode} />
          </div>
        ) : activeTab === 'history' ? (
          <div className="max-w-2xl mx-auto">
            <HistoryPanel
              history={history}
              onSave={handleSave}
              onLoad={handleLoad}
              onDelete={handleDelete}
              income={income}
              expenses={expenses}
              darkMode={darkMode}
            />
          </div>
        ) : (
          <FinancialStatement
            borrowed={borrowed}
            setBorrowed={setBorrowed}
            owed={owed}
            setOwed={setOwed}
            bankAccounts={bankAccounts}
            setBankAccounts={setBankAccounts}
            savings={savings}
            setSavings={setSavings}
            darkMode={darkMode}
          />
        )}
      </main>
    </div>
  );
}
