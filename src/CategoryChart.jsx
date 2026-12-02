const nfUSDWhole = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

const categoryColor = {
  food: "#e66b5e",
  housing: "#4a7daf",
  utilities: "#68a17e",
  transport: "#e0a765",
  entertainment: "#9178c2",
  salary: "#d9c154",
  other: "#8e8e8e",
};

function CategoryChart({ transactions }) {
  const totals = {};
  for (const t of transactions) {
    if (t.type !== "expense") continue;
    totals[t.category] = (totals[t.category] || 0) + t.amount;
  }

  const rows = Object.entries(totals)
    .map(([category, amount]) => ({ category, amount }))
    .sort((a, b) => b.amount - a.amount);

  const max = rows.length > 0 ? rows[0].amount : 0;
  const grandTotal = rows.reduce((sum, r) => sum + r.amount, 0);
  const BAR_MAX_PX = 200;

  return (
    <section className="chart card" aria-label="Spending by category">
      <div className="chart-head">
        <h2 className="section-head">Spending by category</h2>
        <div className="chart-total num">{nfUSDWhole.format(grandTotal)} total</div>
      </div>

      {rows.length === 0 ? (
        <p className="chart-empty">No expenses recorded yet.</p>
      ) : (
        <div
          className="vbars"
          role="list"
          style={{ "--bar-count": rows.length }}
        >
          {rows.map(({ category, amount }) => {
            const heightPx = max > 0 ? Math.max(3, (amount / max) * BAR_MAX_PX) : 3;
            const color = categoryColor[category] ?? categoryColor.other;
            return (
              <div
                key={category}
                className="vbar-col"
                role="listitem"
                aria-label={`${category}: ${nfUSDWhole.format(amount)}`}
              >
                <div className="vbar-value num" aria-hidden="true">
                  {nfUSDWhole.format(amount)}
                </div>
                <div
                  className="vbar-fill"
                  style={{ height: `${heightPx}px`, backgroundColor: color }}
                  aria-hidden="true"
                />
                <div className="vbar-label" aria-hidden="true">{category}</div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}

export default CategoryChart;
