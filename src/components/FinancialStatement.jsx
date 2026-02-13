import { useState } from 'react';
import { Plus, Trash2, Building2, PiggyBank, HandCoins, Wallet, Calendar } from 'lucide-react';
import { formatCurrency } from '../utils/calculations';

export default function FinancialStatement({ 
  borrowed, setBorrowed, 
  owed, setOwed, 
  bankAccounts, setBankAccounts,
  savings, setSavings,
  darkMode 
}) {
  const [activeSection, setActiveSection] = useState('borrowed');

  return (
    <div className="space-y-4 md:space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">Financial Statement</h2>
      </div>

      <div className="flex flex-wrap gap-2">
        {['borrowed', 'owed', 'banks', 'savings'].map((section) => (
          <button
            key={section}
            onClick={() => setActiveSection(section)}
            className={`px-3 sm:px-4 py-2 rounded-lg font-medium transition-all text-sm sm:text-base ${
              activeSection === section
                ? 'bg-indigo-600 text-white'
                : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-slate-600'
            }`}
          >
            {section === 'borrowed' && 'Borrowed'}
            {section === 'owed' && 'Owed'}
            {section === 'banks' && 'Bank Accounts'}
            {section === 'savings' && 'Savings'}
          </button>
        ))}
      </div>

      {activeSection === 'borrowed' && (
        <BorrowedMoney borrowed={borrowed} setBorrowed={setBorrowed} darkMode={darkMode} />
      )}
      {activeSection === 'owed' && (
        <OwedMoney owed={owed} setOwed={setOwed} darkMode={darkMode} />
      )}
      {activeSection === 'banks' && (
        <BankAccounts bankAccounts={bankAccounts} setBankAccounts={setBankAccounts} darkMode={darkMode} />
      )}
      {activeSection === 'savings' && (
        <Savings savings={savings} setSavings={setSavings} darkMode={darkMode} />
      )}
    </div>
  );
}

function BorrowedMoney({ borrowed, setBorrowed, darkMode }) {
  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [note, setNote] = useState('');

  const addBorrowed = (e) => {
    e.preventDefault();
    if (name.trim() && amount > 0) {
      setBorrowed([...borrowed, { id: Date.now(), name, amount: parseFloat(amount), date, note, status: 'unpaid' }]);
      setName('');
      setAmount('');
      setNote('');
      setDate(new Date().toISOString().split('T')[0]);
    }
  };

  const removeBorrowed = (id) => {
    setBorrowed(borrowed.filter(item => item.id !== id));
  };

  const toggleStatus = (id) => {
    setBorrowed(borrowed.map(item => 
      item.id === id ? { ...item, status: item.status === 'paid' ? 'unpaid' : 'paid' } : item
    ));
  };

  const totalBorrowed = borrowed.filter(b => b.status === 'unpaid').reduce((sum, b) => sum + b.amount, 0);

  return (
    <div className="bg-white dark:bg-slate-800/80 rounded-2xl p-4 md:p-6 border border-slate-200 dark:border-slate-700/50 shadow-xl">
      <div className="flex items-center gap-2 mb-4">
        <HandCoins className="w-5 h-5 text-emerald-500" />
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Money Borrowed (From Others)</h3>
      </div>
      
      <div className="bg-emerald-50 dark:bg-emerald-900/20 rounded-xl p-3 mb-4">
        <p className="text-sm text-slate-600 dark:text-slate-400">Total Outstanding</p>
        <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">{formatCurrency(totalBorrowed)}</p>
      </div>

      <form onSubmit={addBorrowed} className="flex flex-col sm:flex-row gap-2 mb-4">
        <div className="relative">
          <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full sm:w-36 pl-9 pr-2 py-2 bg-slate-100 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-xl text-slate-900 dark:text-white text-sm"
          />
        </div>
        <input
          type="text"
          placeholder="Person/Organization name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="flex-1 min-w-[150px] px-3 py-2 bg-slate-100 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-xl text-slate-900 dark:text-white placeholder-slate-400 text-sm"
        />
        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="w-full sm:w-32 px-3 py-2 bg-slate-100 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-xl text-slate-900 dark:text-white placeholder-slate-400 text-sm"
        />
        <button type="submit" className="px-4 py-2 bg-emerald-500 text-white rounded-xl hover:bg-emerald-600 transition-all">
          <Plus className="w-5 h-5" />
        </button>
      </form>

      <div className="space-y-2 max-h-64 overflow-y-auto">
        {borrowed.length === 0 ? (
          <p className="text-slate-500 dark:text-slate-400 text-center py-4">No borrowed money recorded</p>
        ) : (
          borrowed.map((item) => (
            <div key={item.id} className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-700/30 rounded-xl group">
              <div className="min-w-0 flex-1">
                <p className="text-slate-900 dark:text-white font-medium truncate">{item.name}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{item.date} {item.note && `· ${item.note}`}</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => toggleStatus(item.id)}
                  className={`px-2 py-1 text-xs rounded-lg ${item.status === 'paid' ? 'bg-green-100 dark:bg-green-900/30 text-green-600' : 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600'}`}
                >
                  {item.status === 'paid' ? 'Paid' : 'Unpaid'}
                </button>
                <span className={`font-semibold ${item.status === 'paid' ? 'line-through text-slate-400' : 'text-emerald-600 dark:text-emerald-400'}`}>
                  {formatCurrency(item.amount)}
                </span>
                <button onClick={() => removeBorrowed(item.id)} className="p-1.5 text-slate-400 hover:text-red-400 opacity-0 group-hover:opacity-100">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

function OwedMoney({ owed, setOwed, darkMode }) {
  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [note, setNote] = useState('');

  const addOwed = (e) => {
    e.preventDefault();
    if (name.trim() && amount > 0) {
      setOwed([...owed, { id: Date.now(), name, amount: parseFloat(amount), date, note, status: 'unpaid' }]);
      setName('');
      setAmount('');
      setNote('');
      setDate(new Date().toISOString().split('T')[0]);
    }
  };

  const removeOwed = (id) => {
    setOwed(owed.filter(item => item.id !== id));
  };

  const toggleStatus = (id) => {
    setOwed(owed.map(item => 
      item.id === id ? { ...item, status: item.status === 'paid' ? 'unpaid' : 'paid' } : item
    ));
  };

  const totalOwed = owed.filter(b => b.status === 'unpaid').reduce((sum, b) => sum + b.amount, 0);

  return (
    <div className="bg-white dark:bg-slate-800/80 rounded-2xl p-4 md:p-6 border border-slate-200 dark:border-slate-700/50 shadow-xl">
      <div className="flex items-center gap-2 mb-4">
        <Wallet className="w-5 h-5 text-red-500" />
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Money Owed (To Others)</h3>
      </div>
      
      <div className="bg-red-50 dark:bg-red-900/20 rounded-xl p-3 mb-4">
        <p className="text-sm text-slate-600 dark:text-slate-400">Total Outstanding</p>
        <p className="text-2xl font-bold text-red-600 dark:text-red-400">{formatCurrency(totalOwed)}</p>
      </div>

      <form onSubmit={addOwed} className="flex flex-col sm:flex-row gap-2 mb-4">
        <div className="relative">
          <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full sm:w-36 pl-9 pr-2 py-2 bg-slate-100 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-xl text-slate-900 dark:text-white text-sm"
          />
        </div>
        <input
          type="text"
          placeholder="Person/Organization name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="flex-1 min-w-[150px] px-3 py-2 bg-slate-100 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-xl text-slate-900 dark:text-white placeholder-slate-400 text-sm"
        />
        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="w-full sm:w-32 px-3 py-2 bg-slate-100 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-xl text-slate-900 dark:text-white placeholder-slate-400 text-sm"
        />
        <button type="submit" className="px-4 py-2 bg-red-500 text-white rounded-xl hover:bg-red-600 transition-all">
          <Plus className="w-5 h-5" />
        </button>
      </form>

      <div className="space-y-2 max-h-64 overflow-y-auto">
        {owed.length === 0 ? (
          <p className="text-slate-500 dark:text-slate-400 text-center py-4">No owed money recorded</p>
        ) : (
          owed.map((item) => (
            <div key={item.id} className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-700/30 rounded-xl group">
              <div className="min-w-0 flex-1">
                <p className="text-slate-900 dark:text-white font-medium truncate">{item.name}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{item.date} {item.note && `· ${item.note}`}</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => toggleStatus(item.id)}
                  className={`px-2 py-1 text-xs rounded-lg ${item.status === 'paid' ? 'bg-green-100 dark:bg-green-900/30 text-green-600' : 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600'}`}
                >
                  {item.status === 'paid' ? 'Paid' : 'Unpaid'}
                </button>
                <span className={`font-semibold ${item.status === 'paid' ? 'line-through text-slate-400' : 'text-red-600 dark:text-red-400'}`}>
                  {formatCurrency(item.amount)}
                </span>
                <button onClick={() => removeOwed(item.id)} className="p-1.5 text-slate-400 hover:text-red-400 opacity-0 group-hover:opacity-100">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

function BankAccounts({ bankAccounts, setBankAccounts, darkMode }) {
  const [bankName, setBankName] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [balance, setBalance] = useState('');
  const [accountType, setAccountType] = useState('savings');

  const addBankAccount = (e) => {
    e.preventDefault();
    if (bankName.trim() && balance) {
      setBankAccounts([...bankAccounts, { id: Date.now(), bankName, accountNumber, balance: parseFloat(balance), accountType }]);
      setBankName('');
      setAccountNumber('');
      setBalance('');
    }
  };

  const removeBankAccount = (id) => {
    setBankAccounts(bankAccounts.filter(item => item.id !== id));
  };

  const updateBalance = (id, newBalance) => {
    setBankAccounts(bankAccounts.map(item => 
      item.id === id ? { ...item, balance: parseFloat(newBalance) } : item
    ));
  };

  const totalBalance = bankAccounts.reduce((sum, b) => sum + b.balance, 0);

  return (
    <div className="bg-white dark:bg-slate-800/80 rounded-2xl p-4 md:p-6 border border-slate-200 dark:border-slate-700/50 shadow-xl">
      <div className="flex items-center gap-2 mb-4">
        <Building2 className="w-5 h-5 text-blue-500" />
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Bank Accounts</h3>
      </div>
      
      <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-3 mb-4">
        <p className="text-sm text-slate-600 dark:text-slate-400">Total Balance Across All Banks</p>
        <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{formatCurrency(totalBalance)}</p>
      </div>

      <form onSubmit={addBankAccount} className="flex flex-col sm:flex-row gap-2 mb-4">
        <input
          type="text"
          placeholder="Bank Name"
          value={bankName}
          onChange={(e) => setBankName(e.target.value)}
          className="flex-1 min-w-[120px] px-3 py-2 bg-slate-100 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-xl text-slate-900 dark:text-white placeholder-slate-400 text-sm"
        />
        <input
          type="text"
          placeholder="Account No. (optional)"
          value={accountNumber}
          onChange={(e) => setAccountNumber(e.target.value)}
          className="w-full sm:w-40 px-3 py-2 bg-slate-100 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-xl text-slate-900 dark:text-white placeholder-slate-400 text-sm"
        />
        <select
          value={accountType}
          onChange={(e) => setAccountType(e.target.value)}
          className="px-3 py-2 bg-slate-100 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-xl text-slate-900 dark:text-white text-sm"
        >
          <option value="savings">Savings</option>
          <option value="current">Current</option>
          <option value="fixed">Fixed Deposit</option>
        </select>
        <input
          type="number"
          placeholder="Balance"
          value={balance}
          onChange={(e) => setBalance(e.target.value)}
          className="w-full sm:w-32 px-3 py-2 bg-slate-100 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-xl text-slate-900 dark:text-white placeholder-slate-400 text-sm"
        />
        <button type="submit" className="px-4 py-2 bg-blue-500 text-white rounded-xl hover:bg-blue-600 transition-all">
          <Plus className="w-5 h-5" />
        </button>
      </form>

      <div className="space-y-2 max-h-64 overflow-y-auto">
        {bankAccounts.length === 0 ? (
          <p className="text-slate-500 dark:text-slate-400 text-center py-4">No bank accounts added</p>
        ) : (
          bankAccounts.map((item) => (
            <div key={item.id} className="p-3 bg-slate-50 dark:bg-slate-700/30 rounded-xl group">
              <div className="flex items-center justify-between mb-2">
                <div>
                  <p className="text-slate-900 dark:text-white font-medium">{item.bankName}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{item.accountType} {item.accountNumber && `· ${item.accountNumber}`}</p>
                </div>
                <button onClick={() => removeBankAccount(item.id)} className="p-1.5 text-slate-400 hover:text-red-400 opacity-0 group-hover:opacity-100">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <input
                type="number"
                value={item.balance}
                onChange={(e) => updateBalance(item.id, e.target.value)}
                className="w-full px-3 py-2 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-slate-900 dark:text-white text-sm"
              />
            </div>
          ))
        )}
      </div>
    </div>
  );
}

function Savings({ savings, setSavings, darkMode }) {
  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState('general');
  const [interestRate, setInterestRate] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  const addSavings = (e) => {
    e.preventDefault();
    if (name.trim() && amount > 0) {
      setSavings([...savings, { 
        id: Date.now(), 
        name, 
        amount: parseFloat(amount), 
        type,
        interestRate: interestRate ? parseFloat(interestRate) : 0,
        date 
      }]);
      setName('');
      setAmount('');
      setInterestRate('');
      setDate(new Date().toISOString().split('T')[0]);
    }
  };

  const removeSavings = (id) => {
    setSavings(savings.filter(item => item.id !== id));
  };

  const updateAmount = (id, newAmount) => {
    setSavings(savings.map(item => 
      item.id === id ? { ...item, amount: parseFloat(newAmount) } : item
    ));
  };

  const totalSavings = savings.reduce((sum, s) => sum + s.amount, 0);

  return (
    <div className="bg-white dark:bg-slate-800/80 rounded-2xl p-4 md:p-6 border border-slate-200 dark:border-slate-700/50 shadow-xl">
      <div className="flex items-center gap-2 mb-4">
        <PiggyBank className="w-5 h-5 text-violet-500" />
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Savings & Investments</h3>
      </div>
      
      <div className="bg-violet-50 dark:bg-violet-900/20 rounded-xl p-3 mb-4">
        <p className="text-sm text-slate-600 dark:text-slate-400">Total Savings & Investments</p>
        <p className="text-2xl font-bold text-violet-600 dark:text-violet-400">{formatCurrency(totalSavings)}</p>
      </div>

      <form onSubmit={addSavings} className="flex flex-col sm:flex-row gap-2 mb-4">
        <div className="relative">
          <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full sm:w-36 pl-9 pr-2 py-2 bg-slate-100 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-xl text-slate-900 dark:text-white text-sm"
          />
        </div>
        <input
          type="text"
          placeholder="Savings Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="flex-1 min-w-[120px] px-3 py-2 bg-slate-100 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-xl text-slate-900 dark:text-white placeholder-slate-400 text-sm"
        />
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="px-3 py-2 bg-slate-100 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-xl text-slate-900 dark:text-white text-sm"
        >
          <option value="general">General</option>
          <option value="fdr">FDR</option>
          <option value="dps">DPS</option>
          <option value="mutual">Mutual Fund</option>
          <option value="stock">Stock</option>
          <option value="bond">Bond</option>
          <option value="other">Other</option>
        </select>
        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="w-full sm:w-28 px-3 py-2 bg-slate-100 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-xl text-slate-900 dark:text-white placeholder-slate-400 text-sm"
        />
        <input
          type="number"
          placeholder="Interest %"
          value={interestRate}
          onChange={(e) => setInterestRate(e.target.value)}
          className="w-full sm:w-24 px-3 py-2 bg-slate-100 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-xl text-slate-900 dark:text-white placeholder-slate-400 text-sm"
        />
        <button type="submit" className="px-4 py-2 bg-violet-500 text-white rounded-xl hover:bg-violet-600 transition-all">
          <Plus className="w-5 h-5" />
        </button>
      </form>

      <div className="space-y-2 max-h-64 overflow-y-auto">
        {savings.length === 0 ? (
          <p className="text-slate-500 dark:text-slate-400 text-center py-4">No savings recorded</p>
        ) : (
          savings.map((item) => (
            <div key={item.id} className="p-3 bg-slate-50 dark:bg-slate-700/30 rounded-xl group">
              <div className="flex items-center justify-between mb-2">
                <div className="min-w-0 flex-1">
                  <p className="text-slate-900 dark:text-white font-medium">{item.name}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{item.date} · {item.type} {item.interestRate > 0 && `· ${item.interestRate}%`}</p>
                </div>
                <button onClick={() => removeSavings(item.id)} className="p-1.5 text-slate-400 hover:text-red-400 opacity-0 group-hover:opacity-100 flex-shrink-0">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <input
                type="number"
                value={item.amount}
                onChange={(e) => updateAmount(item.id, e.target.value)}
                className="w-full px-3 py-2 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-slate-900 dark:text-white text-sm"
              />
            </div>
          ))
        )}
      </div>
    </div>
  );
}
