import { FileText, Download, Loader2 } from 'lucide-react';
import { useState } from 'react';
import { exportToCSV, exportToPDF } from '../utils/exportUtils';

export default function ExportButtons({ income, expenses, summary, darkMode, borrowed, owed, bankAccounts, savings }) {
  const [exporting, setExporting] = useState({ csv: false, pdf: false });

  const handleCSV = async () => {
    setExporting(prev => ({ ...prev, csv: true }));
    await new Promise(resolve => setTimeout(resolve, 500));
    exportToCSV(income, expenses, summary, borrowed, owed, bankAccounts, savings);
    setExporting(prev => ({ ...prev, csv: false }));
  };

  const handlePDF = async () => {
    setExporting(prev => ({ ...prev, pdf: true }));
    await new Promise(resolve => setTimeout(resolve, 500));
    exportToPDF(income, expenses, summary, borrowed, owed, bankAccounts, savings);
    setExporting(prev => ({ ...prev, pdf: false }));
  };

  return (
    <div className="flex gap-2">
      <button
        onClick={handleCSV}
        disabled={exporting.csv}
        className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 bg-slate-200 dark:bg-slate-700/80 border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-white rounded-lg sm:rounded-xl hover:bg-slate-300 dark:hover:bg-slate-600 transition-all disabled:opacity-50 text-sm sm:text-base"
      >
        {exporting.csv ? (
          <Loader2 className="w-4 h-4 animate-spin" />
        ) : (
          <FileText className="w-4 h-4" />
        )}
        <span className="hidden sm:inline">Export CSV</span>
        <span className="sm:hidden">CSV</span>
      </button>
      <button
        onClick={handlePDF}
        disabled={exporting.pdf}
        className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg sm:rounded-xl hover:shadow-lg hover:shadow-indigo-500/25 transition-all disabled:opacity-50 text-sm sm:text-base"
      >
        {exporting.pdf ? (
          <Loader2 className="w-4 h-4 animate-spin" />
        ) : (
          <Download className="w-4 h-4" />
        )}
        <span className="hidden sm:inline">Export PDF</span>
        <span className="sm:hidden">PDF</span>
      </button>
    </div>
  );
}
