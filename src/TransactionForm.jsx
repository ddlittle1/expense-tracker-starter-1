import { useState } from 'react'
import { categories } from './constants'

function TransactionForm({ onAdd }) {
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("expense");
  const [category, setCategory] = useState("food");

  const handleSubmit = (e) => {
    e.preventDefault();
    const numericAmount = Number(amount);
    if (!description || !amount || !Number.isFinite(numericAmount) || numericAmount <= 0) return;

    onAdd({
      id: Date.now(),
      description,
      amount: numericAmount,
      type,
      category,
      date: new Date().toISOString().split('T')[0],
    });

    setDescription("");
    setAmount("");
    setType("expense");
    setCategory("food");
  };

  return (
    <section className="card">
      <h2 className="section-head">Add a transaction</h2>
      <form className="entry-form" onSubmit={handleSubmit}>
        <div className="entry-field entry-field--wide">
          <label htmlFor="entry-desc">Description</label>
          <input
            id="entry-desc"
            type="text"
            placeholder="Coffee, rent, paycheck…"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        <div className="entry-field entry-field--numeric">
          <label htmlFor="entry-amount">Amount</label>
          <input
            id="entry-amount"
            type="number"
            step="0.01"
            placeholder="0.00"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </div>

        <div className="entry-field">
          <label htmlFor="entry-type">Type</label>
          <select
            id="entry-type"
            value={type}
            onChange={(e) => setType(e.target.value)}
          >
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>
        </div>

        <div className="entry-field">
          <label htmlFor="entry-cat">Category</label>
          <select
            id="entry-cat"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        <button type="submit" className="entry-submit">
          Add transaction
        </button>
      </form>
    </section>
  );
}

export default TransactionForm;
