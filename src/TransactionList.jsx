import { useState } from 'react'
import { categories } from './constants'

const nfUSD = new Intl.NumberFormat("en-US", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

function formatDate(iso) {
  const [, m, d] = iso.split("-").map(Number);
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${months[m - 1]} ${d}`;
}

function TransactionList({ transactions, onDelete, onClear }) {
  const [filterType, setFilterType] = useState("all");
  const [filterCategory, setFilterCategory] = useState("all");

  const handleDelete = (t) => {
    if (window.confirm(`Delete "${t.description}"?`)) {
      onDelete(t.id);
    }
  };

  const handleClear = () => {
    const n = transactions.length;
    if (window.confirm(`Delete all ${n} transaction${n === 1 ? '' : 's'}?`)) {
      onClear();
    }
  };

  const chronological = [...transactions].sort((a, b) =>
    a.date === b.date ? a.id - b.id : a.date.localeCompare(b.date)
  );

  let displayed = chronological;
  if (filterType !== "all") displayed = displayed.filter((t) => t.type === filterType);
  if (filterCategory !== "all") displayed = displayed.filter((t) => t.category === filterCategory);

  return (
    <section className="card">
      <div className="list-head">
        <h2 className="section-head">Transactions</h2>
        <div className="list-actions">
          <div className="filters">
            <label className="filter-field">
              <span>Type</span>
              <select value={filterType} onChange={(e) => setFilterType(e.target.value)}>
                <option value="all">All</option>
                <option value="income">Income</option>
                <option value="expense">Expense</option>
              </select>
            </label>
            <label className="filter-field">
              <span>Category</span>
              <select value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)}>
                <option value="all">All</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </label>
          </div>
          {transactions.length > 0 && (
            <button type="button" className="list-clear" onClick={handleClear}>
              Clear all
            </button>
          )}
        </div>
      </div>

      {displayed.length === 0 ? (
        <p className="empty">
          {transactions.length === 0
            ? "No transactions yet. Add one above to get started."
            : "No transactions match those filters."}
        </p>
      ) : (
        <div className="entries-wrap">
          <table className="entries">
            <thead>
              <tr>
                <th className="col-date">Date</th>
                <th className="col-desc">Description</th>
                <th className="col-cat">Category</th>
                <th className="col-amount">Amount</th>
                <th className="col-actions" aria-label="Actions"></th>
              </tr>
            </thead>
            <tbody>
              {displayed.map((t) => {
                const isIncome = t.type === "income";
                return (
                  <tr key={t.id}>
                    <td className="col-date date num">{formatDate(t.date)}</td>
                    <td className="col-desc desc">{t.description}</td>
                    <td className="col-cat">
                      <span className="chip">{t.category}</span>
                    </td>
                    <td className={`col-amount num ${isIncome ? "amount--in" : "amount--out"}`}>
                      {isIncome ? "+" : "−"}${nfUSD.format(t.amount)}
                    </td>
                    <td className="col-actions">
                      <button
                        type="button"
                        className="row-delete"
                        onClick={() => handleDelete(t)}
                        aria-label={`Delete ${t.description}`}
                        title="Delete"
                      >
                        ×
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default TransactionList;
