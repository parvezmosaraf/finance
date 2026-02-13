import { TrendingUp, TrendingDown, DollarSign, Percent, PiggyBank } from 'lucide-react';
import { formatCurrency, formatPercentage } from '../utils/calculations';

export default function SummaryCards({ summary }) {
  const cards = [
    {
      label: 'Total Income',
      value: formatCurrency(summary.totalIncome),
      icon: DollarSign,
      gradient: 'from-emerald-500 to-emerald-600',
      bgGlow: 'bg-emerald-500/20',
    },
    {
      label: 'Total Expenses',
      value: formatCurrency(summary.totalExpenses),
      icon: TrendingDown,
      gradient: 'from-red-500 to-red-600',
      bgGlow: 'bg-red-500/20',
    },
    {
      label: 'Net Savings',
      value: formatCurrency(summary.netSavings),
      icon: PiggyBank,
      gradient: summary.netSavings >= 0 ? 'from-blue-500 to-blue-600' : 'from-orange-500 to-orange-600',
      bgGlow: 'bg-blue-500/20',
    },
    {
      label: 'Savings Rate',
      value: formatPercentage(summary.savingsRate),
      icon: Percent,
      gradient: 'from-violet-500 to-violet-600',
      bgGlow: 'bg-violet-500/20',
    },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-4">
      {cards.map((card, index) => (
        <div
          key={card.label}
          className="relative overflow-hidden rounded-xl sm:rounded-2xl bg-white dark:bg-slate-800/80 backdrop-blur-sm border border-slate-200 dark:border-slate-700/50 p-3 sm:p-5 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
          style={{ animationDelay: `${index * 100}ms` }}
        >
          <div className={`absolute top-0 right-0 w-16 h-16 sm:w-24 sm:h-24 ${card.bgGlow} rounded-full -translate-y-1/2 translate-x-1/2`} />
          
          <div className="relative z-10">
            <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
              <div className={`p-1.5 sm:p-2 rounded-lg sm:rounded-xl bg-gradient-to-br ${card.gradient}`}>
                <card.icon className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
              </div>
              <span className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm font-medium">{card.label}</span>
            </div>
            
            <p className={`text-lg sm:text-2xl font-bold ${
              card.label === 'Net Savings' && summary.netSavings < 0
                ? 'text-orange-500 dark:text-orange-400'
                : 'text-slate-900 dark:text-white'
            }`}>
              {card.value}
            </p>
            
            {card.label === 'Net Savings' && summary.netSavings < 0 && (
              <p className="text-orange-500 dark:text-orange-400 text-xs mt-1 hidden sm:block">Expenses exceed income!</p>
            )}
            {card.label === 'Savings Rate' && summary.savingsRate < 0 && (
              <p className="text-orange-500 dark:text-orange-400 text-xs mt-1 hidden sm:block">Negative savings rate</p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
