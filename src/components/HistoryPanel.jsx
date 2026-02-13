import { Save, Trash2, Clock, FolderOpen } from 'lucide-react';
import { useState } from 'react';
import { formatCurrency } from '../utils/calculations';

export default function HistoryPanel({ history, onSave, onLoad, onDelete, income, expenses, darkMode }) {
  const [saveName, setSaveName] = useState('');
  const [showSaveModal, setShowSaveModal] = useState(false);

  const handleSave = () => {
    if (saveName.trim()) {
      onSave(saveName.trim(), income, expenses);
      setSaveName('');
      setShowSaveModal(false);
    }
  };

  return (
    <div className="bg-white dark:bg-slate-800/80 backdrop-blur-sm rounded-2xl p-4 md:p-6 border border-slate-200 dark:border-slate-700/50 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <h2 className="text-lg md:text-xl font-semibold flex items-center gap-2 text-slate-900 dark:text-white">
          <span className="w-2 h-5 md:h-6 bg-amber-500 rounded-full"></span>
          Saved Budgets
        </h2>
        <button
          onClick={() => setShowSaveModal(true)}
          className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:shadow-lg hover:shadow-indigo-500/25 transition-all text-sm sm:text-base"
        >
          <Save className="w-4 h-4" />
          Save Current
        </button>
      </div>

      {showSaveModal && (
        <div className="mb-4 p-3 md:p-4 bg-slate-100 dark:bg-slate-700/50 rounded-xl">
          <input
            type="text"
            placeholder="Budget name"
            value={saveName}
            onChange={(e) => setSaveName(e.target.value)}
            className="w-full px-3 md:px-4 py-2 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 mb-2 md:mb-3"
            onKeyPress={(e) => e.key === 'Enter' && handleSave()}
          />
          <div className="flex gap-2">
            <button
              onClick={handleSave}
              className="flex-1 px-3 md:px-4 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-all text-sm sm:text-base"
            >
              Save
            </button>
            <button
              onClick={() => {
                setShowSaveModal(false);
                setSaveName('');
              }}
              className="px-3 sm:px-4 py-2 bg-slate-300 dark:bg-slate-600 text-slate-700 dark:text-white rounded-lg hover:bg-slate-400 dark:hover:bg-slate-500 transition-all text-sm"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      <div className="space-y-2 sm:space-y-3 max-h-80 sm:max-h-96 overflow-y-auto">
        {history.length === 0 ? (
          <div className="text-center py-8 sm:py-12 text-slate-500 dark:text-slate-400">
            <FolderOpen className="w-10 h-10 sm:w-12 sm:h-12 mx-auto mb-2 sm:mb-3 opacity-50" />
            <p className="text-sm sm:text-base">No saved budgets yet</p>
            <p className="text-xs sm:text-sm mt-1">Save your current budget to access it later</p>
          </div>
        ) : (
          history.map((item) => (
            <div
              key={item.id}
              className="p-3 sm:p-4 bg-slate-50 dark:bg-slate-700/30 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700/50 transition-all group"
            >
              <div className="flex items-start justify-between mb-2 gap-2">
                <div className="min-w-0 flex-1">
                  <h3 className="text-slate-900 dark:text-white font-medium truncate">{item.name}</h3>
                  <div className="flex items-center gap-1 text-slate-500 dark:text-slate-400 text-xs sm:text-sm mt-1">
                    <Clock className="w-3 h-3 flex-shrink-0" />
                    <span className="truncate">{new Date(item.date).toLocaleDateString()}</span>
                  </div>
                </div>
                <div className="flex gap-1 flex-shrink-0">
                  <button
                    onClick={() => onLoad(item)}
                    className="p-1.5 sm:p-2 text-slate-400 hover:text-indigo-500 hover:bg-indigo-500/10 rounded-lg transition-all"
                    title="Load budget"
                  >
                    <FolderOpen className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => onDelete(item.id)}
                    className="p-1.5 sm:p-2 text-slate-400 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-all"
                    title="Delete budget"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-1 sm:gap-4 text-xs sm:text-sm">
                <span className="text-emerald-600 dark:text-emerald-400">
                  Income: {formatCurrency(item.income.reduce((sum, i) => sum + i.amount, 0))}
                </span>
                <span className="text-red-600 dark:text-red-400">
                  Expenses: {formatCurrency(item.expenses.reduce((sum, e) => sum + e.amount, 0))}
                </span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
