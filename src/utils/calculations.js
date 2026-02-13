export const EXPENSE_CATEGORIES = [
  { id: 'housing', name: 'Housing', color: '#6366f1' },
  { id: 'food', name: 'Food', color: '#10b981' },
  { id: 'transport', name: 'Transport', color: '#f59e0b' },
  { id: 'utilities', name: 'Utilities', color: '#3b82f6' },
  { id: 'entertainment', name: 'Entertainment', color: '#ec4899' },
  { id: 'healthcare', name: 'Healthcare', color: '#ef4444' },
  { id: 'shopping', name: 'Shopping', color: '#8b5cf6' },
  { id: 'education', name: 'Education', color: '#14b8a6' },
  { id: 'other', name: 'Other', color: '#64748b' },
];

export function calculateTotalIncome(income) {
  return income.reduce((sum, item) => sum + (parseFloat(item.amount) || 0), 0);
}

export function calculateTotalExpenses(expenses) {
  return expenses.reduce((sum, item) => sum + (parseFloat(item.amount) || 0), 0);
}

export function calculateNetSavings(totalIncome, totalExpenses) {
  return totalIncome - totalExpenses;
}

export function calculateSavingsRate(totalIncome, totalExpenses) {
  if (totalIncome === 0) return 0;
  return ((totalIncome - totalExpenses) / totalIncome) * 100;
}

export function getExpensesByCategory(expenses) {
  const categoryMap = {};
  
  EXPENSE_CATEGORIES.forEach(cat => {
    categoryMap[cat.id] = {
      ...cat,
      amount: 0,
    };
  });
  
  expenses.forEach(expense => {
    if (categoryMap[expense.category]) {
      categoryMap[expense.category].amount += parseFloat(expense.amount) || 0;
    }
  });
  
  return Object.values(categoryMap).filter(cat => cat.amount > 0);
}

export function formatCurrency(amount) {
  return new Intl.NumberFormat('en-BD', {
    style: 'currency',
    currency: 'BDT',
  }).format(amount);
}

export function formatPercentage(value) {
  return `${value.toFixed(1)}%`;
}
