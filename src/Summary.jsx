const nfUSD = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

function Summary({ transactions }) {
  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpenses;

  return (
    <section className="summary" aria-label="Summary">
      <div className="stat stat--in">
        <div className="stat-label">Income</div>
        <div className="stat-value stat-value--in num">
          {nfUSD.format(totalIncome)}
        </div>
      </div>

      <div className="stat stat--out">
        <div className="stat-label">Expenses</div>
        <div className="stat-value stat-value--out num">
          {nfUSD.format(totalExpenses)}
        </div>
      </div>

      <div className="stat stat--primary">
        <div className="stat-label">Balance</div>
        <div
          className={`stat-value num ${balance < 0 ? "stat-value--negative" : ""}`}
        >
          {nfUSD.format(balance)}
        </div>
      </div>
    </section>
  );
}

export default Summary;
