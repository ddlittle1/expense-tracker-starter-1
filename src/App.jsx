import { useState, useEffect } from 'react'
import './App.css'
import Summary from './Summary'
import CategoryChart from './CategoryChart'
import TransactionForm from './TransactionForm'
import TransactionList from './TransactionList'

const SEED_TRANSACTIONS = [
  { id: 1, description: "Salary", amount: 5000, type: "income", category: "salary", date: "2025-01-01" },
  { id: 2, description: "Rent", amount: 1200, type: "expense", category: "housing", date: "2025-01-02" },
  { id: 3, description: "Groceries", amount: 150, type: "expense", category: "food", date: "2025-01-03" },
  { id: 4, description: "Freelance Work", amount: 800, type: "income", category: "salary", date: "2025-01-05" },
  { id: 5, description: "Electric Bill", amount: 95, type: "expense", category: "utilities", date: "2025-01-06" },
  { id: 6, description: "Dinner Out", amount: 65, type: "expense", category: "food", date: "2025-01-07" },
  { id: 7, description: "Gas", amount: 45, type: "expense", category: "transport", date: "2025-01-08" },
  { id: 8, description: "Netflix", amount: 15, type: "expense", category: "entertainment", date: "2025-01-10" },
];

function getInitialTheme() {
  if (typeof window === 'undefined') return 'light';
  const saved = window.localStorage.getItem('et-theme');
  if (saved === 'light' || saved === 'dark') return saved;
  if (window.matchMedia?.('(prefers-color-scheme: dark)').matches) return 'dark';
  return 'light';
}

function getInitialTransactions() {
  if (typeof window === 'undefined') return SEED_TRANSACTIONS;
  try {
    const saved = window.localStorage.getItem('et-transactions');
    if (!saved) return SEED_TRANSACTIONS;
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : SEED_TRANSACTIONS;
  } catch {
    return SEED_TRANSACTIONS;
  }
}

function ThemeToggle({ theme, onChange }) {
  const next = theme === 'light' ? 'dark' : 'light';
  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={() => onChange(next)}
      aria-label={`Switch to ${next} theme`}
      title={`Switch to ${next} theme`}
    >
      {theme === 'light' ? (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
        </svg>
      ) : (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
        </svg>
      )}
    </button>
  );
}

function App() {
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem('et-theme', theme);
  }, [theme]);

  const [transactions, setTransactions] = useState(getInitialTransactions);

  useEffect(() => {
    window.localStorage.setItem('et-transactions', JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = (t) => setTransactions((prev) => [...prev, t]);
  const deleteTransaction = (id) =>
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  const clearTransactions = () => setTransactions([]);

  return (
    <div className="page">
      <header className="mast">
        <div className="mast-text">
          <div className="mast-title">Expense Tracker</div>
          <div className="mast-sub">Track income, expenses, and where the money went.</div>
        </div>
        <ThemeToggle theme={theme} onChange={setTheme} />
      </header>

      <main className="column">
        <Summary transactions={transactions} />
        <CategoryChart transactions={transactions} />
        <TransactionForm onAdd={addTransaction} />
        <TransactionList
          transactions={transactions}
          onDelete={deleteTransaction}
          onClear={clearTransactions}
        />
      </main>
    </div>
  );
}

export default App
