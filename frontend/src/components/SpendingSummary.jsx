const fmt = (n) =>
  new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP' }).format(n)

export default function SpendingSummary({ summary }) {
  const entries = Object.entries(summary).sort((a, b) => b[1] - a[1])
  const total = entries.reduce((s, [, v]) => s + v, 0)

  return (
    <div className="card">
      <h2>Spending by Category</h2>
      {entries.length === 0 ? (
        <p className="empty">No expense data yet.</p>
      ) : (
        <div className="summary-list">
          {entries.map(([cat, amt]) => (
            <div key={cat} className="summary-item">
              <div className="summary-bar-wrap">
                <span className="summary-cat">{cat}</span>
                <div className="bar-bg">
                  <div
                    className="bar-fill"
                    style={{ width: `${(amt / total) * 100}%` }}
                  />
                </div>
              </div>
              <span className="summary-amt">{fmt(amt)}</span>
            </div>
          ))}
          <div className="summary-total">
            <span>Total Expenses</span>
            <span>{fmt(total)}</span>
          </div>
        </div>
      )}
    </div>
  )
}
