import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import { formatCurrency } from '../utils/calculations';

const CustomTooltip = ({ active, payload, darkMode }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 px-3 py-2 rounded-lg shadow-xl">
        <p className="text-slate-900 dark:text-white font-medium">{payload[0].name}</p>
        <p className="text-slate-600 dark:text-slate-300">{formatCurrency(payload[0].value)}</p>
      </div>
    );
  }
  return null;
};

export default function Charts({ expenses, summary, darkMode }) {
  const pieData = expenses.reduce((acc, expense) => {
    const existing = acc.find(item => item.name === expense.category);
    if (existing) {
      existing.value += expense.amount;
    } else {
      const category = getCategoryInfo(expense.category);
      acc.push({ name: category.name, value: expense.amount, color: category.color });
    }
    return acc;
  }, []);

  const barData = [
    {
      name: 'Budget',
      Income: summary.totalIncome,
      Expenses: summary.totalExpenses,
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
      <div className="bg-white dark:bg-slate-800/80 backdrop-blur-sm rounded-2xl p-4 md:p-6 border border-slate-200 dark:border-slate-700/50 shadow-xl">
        <h2 className="text-lg md:text-xl font-semibold mb-3 md:mb-4 flex items-center gap-2 text-slate-900 dark:text-white">
          <span className="w-2 h-5 md:h-6 bg-violet-500 rounded-full"></span>
          Expense Distribution
        </h2>
        
        {pieData.length > 0 ? (
          <div className="h-48 sm:h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={70}
                  paddingAngle={2}
                  dataKey="value"
                  animationBegin={0}
                  animationDuration={800}
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip darkMode={darkMode} />} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <div className="h-48 sm:h-64 flex items-center justify-center text-slate-500 dark:text-slate-400 text-sm">
            Add expenses to see distribution
          </div>
        )}
        
        <div className="flex flex-wrap gap-2 sm:gap-3 mt-3 md:mt-4 justify-center">
          {pieData.map((item, index) => (
            <div key={index} className="flex items-center gap-1.5 sm:gap-2">
              <span
                className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full"
                style={{ backgroundColor: item.color }}
              />
              <span className="text-slate-600 dark:text-slate-400 text-sm">{item.name}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800/80 backdrop-blur-sm rounded-2xl p-4 md:p-6 border border-slate-200 dark:border-slate-700/50 shadow-xl">
        <h2 className="text-lg md:text-xl font-semibold mb-3 md:mb-4 flex items-center gap-2 text-slate-900 dark:text-white">
          <span className="w-2 h-5 md:h-6 bg-blue-500 rounded-full"></span>
          Income vs Expenses
        </h2>
        
        <div className="h-48 sm:h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={barData} barGap={8}>
              <XAxis dataKey="name" tick={{ fill: darkMode ? '#94a3b8' : '#64748b', fontSize: 12 }} axisLine={{ stroke: darkMode ? '#475569' : '#cbd5e1' }} />
              <YAxis
                tick={{ fill: darkMode ? '#94a3b8' : '#64748b', fontSize: 11 }}
                axisLine={{ stroke: darkMode ? '#475569' : '#cbd5e1' }}
                tickFormatter={(value) => `${(value / 1000).toFixed(0)}k`}
                width={40}
              />
              <Tooltip content={<CustomTooltip darkMode={darkMode} />} />
              <Bar dataKey="Income" fill="#10b981" radius={[4, 4, 0, 0]} animationDuration={800} />
              <Bar dataKey="Expenses" fill="#ef4444" radius={[4, 4, 0, 0]} animationDuration={800} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="flex justify-center gap-4 sm:gap-6 mt-3 md:mt-4">
          <div className="flex items-center gap-1.5 sm:gap-2">
            <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-emerald-500 rounded-full"></span>
            <span className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm">Income</span>
          </div>
          <div className="flex items-center gap-1.5 sm:gap-2">
            <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-red-500 rounded-full"></span>
            <span className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm">Expenses</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function getCategoryInfo(categoryId) {
  const categories = {
    housing: { name: 'Housing', color: '#6366f1' },
    food: { name: 'Food', color: '#10b981' },
    transport: { name: 'Transport', color: '#f59e0b' },
    utilities: { name: 'Utilities', color: '#3b82f6' },
    entertainment: { name: 'Entertainment', color: '#ec4899' },
    healthcare: { name: 'Healthcare', color: '#ef4444' },
    shopping: { name: 'Shopping', color: '#8b5cf6' },
    education: { name: 'Education', color: '#14b8a6' },
    other: { name: 'Other', color: '#64748b' },
  };
  return categories[categoryId] || { name: 'Other', color: '#64748b' };
}
