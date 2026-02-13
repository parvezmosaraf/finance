import { useState } from 'react';
import { Plus, Trash2, DollarSign, Calendar } from 'lucide-react';
import { EXPENSE_CATEGORIES, formatCurrency } from '../utils/calculations';

export default function BudgetForm({ income, setIncome, expenses, setExpenses, onAddIncome, onAddExpense, onRemoveIncome, onRemoveExpense }) {
  const [incomeName, setIncomeName] = useState('');
  const [incomeAmount, setIncomeAmount] = useState('');
  const [incomeDate, setIncomeDate] = useState(new Date().toISOString().split('T')[0]);
  const [expenseName, setExpenseName] = useState('');
  const [expenseAmount, setExpenseAmount] = useState('');
  const [expenseDate, setExpenseDate] = useState(new Date().toISOString().split('T')[0]);
  const [expenseCategory, setExpenseCategory] = useState('housing');

  const addIncome = async (e) => {
    e.preventDefault();
    if (incomeName.trim() && incomeAmount > 0) {
      await onAddIncome({ 
        name: incomeName, 
        amount: parseFloat(incomeAmount),
        date: incomeDate 
      });
      setIncomeName('');
      setIncomeAmount('');
      setIncomeDate(new Date().toISOString().split('T')[0]);
    }
  };

  const addExpense = async (e) => {
    e.preventDefault();
    if (expenseName.trim() && expenseAmount > 0) {
      await onAddExpense({ 
        name: expenseName, 
        amount: parseFloat(expenseAmount), 
        category: expenseCategory,
        date: expenseDate
      });
      setExpenseName('');
      setExpenseAmount('');
      setExpenseDate(new Date().toISOString().split('T')[0]);
    }
  };

  const removeIncome = async (id) => {
    await onRemoveIncome(id);
  };

  const removeExpense = async (id) => {
    await onRemoveExpense(id);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
      <div className="bg-white dark:bg-slate-800/80 backdrop-blur-sm rounded-2xl p-4 md:p-6 border border-slate-200 dark:border-slate-700/50 shadow-xl">
        <h2 className="text-lg md:text-xl font-semibold mb-3 md:mb-4 flex items-center gap-2 text-slate-900 dark:text-white">
          <span className="w-2 h-5 md:h-6 bg-emerald-500 rounded-full"></span>
          Income Sources
        </h2>
        
        <form onSubmit={addIncome} className="flex flex-col sm:flex-row gap-2 mb-3 md:mb-4">
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="date"
              value={incomeDate}
              onChange={(e) => setIncomeDate(e.target.value)}
              className="w-full sm:w-36 pl-9 pr-2 py-2 md:py-3 bg-slate-100 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all text-sm"
            />
          </div>
          <input
            type="text"
            placeholder="Source name"
            value={incomeName}
            onChange={(e) => setIncomeName(e.target.value)}
            className="flex-1 min-w-[120px] px-3 md:px-4 py-2 md:py-3 bg-slate-100 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-xl text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
          />
          <div className="relative">
            <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="number"
              placeholder="Amount"
              value={incomeAmount}
              onChange={(e) => setIncomeAmount(e.target.value)}
              min="0"
              step="0.01"
              className="w-full sm:w-28 md:w-32 pl-9 pr-3 md:pr-4 py-2 md:py-3 bg-slate-100 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-xl text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
            />
          </div>
          <button
            type="submit"
            className="px-3 md:px-4 py-2 md:py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white rounded-xl hover:from-emerald-600 hover:to-emerald-700 transition-all shadow-lg shadow-emerald-500/25"
          >
            <Plus className="w-5 h-5" />
          </button>
        </form>

        <div className="space-y-2 max-h-48 md:max-h-64 overflow-y-auto">
          {income.length === 0 ? (
            <p className="text-slate-500 dark:text-slate-400 text-center py-6 md:py-8">No income sources added</p>
          ) : (
            income.map((item) => (
              <div
                key={item.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3 bg-slate-50 dark:bg-slate-700/30 rounded-xl group hover:bg-slate-100 dark:hover:bg-slate-700/50 transition-all"
              >
                <div className="min-w-0">
                  <span className="text-slate-900 dark:text-white font-medium truncate block">{item.name}</span>
                  <span className="text-slate-500 dark:text-slate-400 text-xs">{item.date}</span>
                </div>
                  <div className="flex items-center gap-2 sm:gap-3">
                    <span className="text-emerald-600 dark:text-emerald-400 font-semibold whitespace-nowrap">{formatCurrency(item.amount)}</span>
                  <button
                    onClick={() => removeIncome(item.id)}
                    className="p-1.5 text-slate-400 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-all opacity-100 sm:opacity-0 sm:group-hover:opacity-100"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800/80 backdrop-blur-sm rounded-2xl p-4 md:p-6 border border-slate-200 dark:border-slate-700/50 shadow-xl">
        <h2 className="text-lg md:text-xl font-semibold mb-3 md:mb-4 flex items-center gap-2 text-slate-900 dark:text-white">
          <span className="w-2 h-5 md:h-6 bg-red-500 rounded-full"></span>
          Expenses
        </h2>
        
        <form onSubmit={addExpense} className="flex flex-col sm:flex-row gap-2 mb-3 md:mb-4">
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="date"
              value={expenseDate}
              onChange={(e) => setExpenseDate(e.target.value)}
              className="w-full sm:w-36 pl-9 pr-2 py-2 md:py-3 bg-slate-100 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all text-sm"
            />
          </div>
          <select
            value={expenseCategory}
            onChange={(e) => setExpenseCategory(e.target.value)}
            className="px-3 py-2 md:py-3 bg-slate-100 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all"
          >
            {EXPENSE_CATEGORIES.map((cat) => (
              <option key={cat.id} value={cat.id}>{cat.name}</option>
            ))}
          </select>
          <input
            type="text"
            placeholder="Description"
            value={expenseName}
            onChange={(e) => setExpenseName(e.target.value)}
            className="flex-1 min-w-[100px] sm:w-24 md:w-28 pl-3 md:px-4 py-2 md:py-3 bg-slate-100 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-xl text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all"
          />
          <div className="relative">
            <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="number"
              placeholder="Amount"
              value={expenseAmount}
              onChange={(e) => setExpenseAmount(e.target.value)}
              min="0"
              step="0.01"
              className="w-full sm:w-24 md:w-28 pl-8 md:pl-9 pr-3 md:pr-4 py-2 md:py-3 bg-slate-100 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-xl text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all"
            />
          </div>
          <button
            type="submit"
            className="px-3 md:px-4 py-2 md:py-3 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-xl hover:from-red-600 hover:to-red-700 transition-all shadow-lg shadow-red-500/25"
          >
            <Plus className="w-5 h-5" />
          </button>
        </form>

        <div className="space-y-2 max-h-48 md:max-h-64 overflow-y-auto">
          {expenses.length === 0 ? (
            <p className="text-slate-500 dark:text-slate-400 text-center py-6 md:py-8">No expenses added</p>
          ) : (
            expenses.map((item) => {
              const category = EXPENSE_CATEGORIES.find(c => c.id === item.category);
              return (
                <div
                  key={item.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3 bg-slate-50 dark:bg-slate-700/30 rounded-xl group hover:bg-slate-100 dark:hover:bg-slate-700/50 transition-all"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className="w-3 h-3 rounded-full flex-shrink-0"
                      style={{ backgroundColor: category?.color }}
                    />
                    <div className="min-w-0">
                      <span className="text-slate-900 dark:text-white font-medium block truncate">{item.name}</span>
                      <span className="text-slate-500 dark:text-slate-400 text-xs">{item.date} · {category?.name}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 sm:gap-3">
                    <span className="text-red-600 dark:text-red-400 font-semibold whitespace-nowrap">{formatCurrency(item.amount)}</span>
                    <button
                      onClick={() => removeExpense(item.id)}
                      className="p-1.5 text-slate-400 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-all opacity-100 sm:opacity-0 sm:group-hover:opacity-100"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
